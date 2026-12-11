<?php
/**
 * Booking form handler for Dr.Vlyalko CLINIC (works on any PHP 7.4+ hosting).
 * Receives JSON from assets/js/main.js, emails the clinic and optionally posts to Telegram.
 * Configure below. Returns {"ok":true} or {"ok":false,"error":"..."}.
 */
const MAIL_TO        = 'office@dr.vlyalko-clinic.com';
const MAIL_FROM      = 'no-reply@dr.vlyalko-clinic.com';
const TELEGRAM_TOKEN = '';   // optional: bot token from @BotFather
const TELEGRAM_CHAT  = '';   // optional: chat id of the admin group/user

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out(bool $ok, string $err = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $err], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'method', 405);

$raw  = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) $data = $_POST;

$clean = static function ($v, int $max): string {
    $v = is_string($v) ? $v : '';
    $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v));
    return mb_substr($v, 0, $max);
};
$name    = $clean($data['name'] ?? '', 80);
$phone   = $clean($data['phone'] ?? '', 32);
$service = $clean($data['service'] ?? 'Консультація', 80);
$message = $clean($data['message'] ?? '', 1000);
$page    = $clean($data['page'] ?? '', 300);
$utm     = $clean($data['utm'] ?? '', 300);
$elapsed = (int)($data['elapsed'] ?? 99);

if (!empty($data['website'])) out(true);              // honeypot: pretend success
if (mb_strlen($name) < 2) out(false, 'name', 422);
$digits = preg_replace('/\D/', '', $phone);
if (strlen($digits) < 9 || strlen($digits) > 15) out(false, 'phone', 422);
if ($elapsed < 2) out(true);                            // bot-speed submissions

// naive per-IP rate limit: 5 requests / 10 min
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rl = sys_get_temp_dir() . '/vlyalko_rl_' . md5($ip);
$hits = array_filter(array_map('intval', explode(',', @file_get_contents($rl) ?: '')), static fn($t) => $t > time() - 600);
if (count($hits) >= 5) out(false, 'rate', 429);
$hits[] = time();
@file_put_contents($rl, implode(',', $hits));

$lines = [
    "Ім'я: $name",
    "Телефон: $phone",
    "Послуга: $service",
    $message !== '' ? "Коментар: $message" : null,
    "Сторінка: $page",
    $utm !== '' ? "UTM: $utm" : null,
    'Час: ' . date('d.m.Y H:i'),
];
$text = implode("\n", array_filter($lines, static fn($l) => $l !== null));

$sent = false;
$subject = '=?UTF-8?B?' . base64_encode("Нова заявка з сайту: $service") . '?=';
$headers = implode("\r\n", [
    'From: Dr.Vlyalko CLINIC <' . MAIL_FROM . '>',
    'Reply-To: ' . MAIL_TO,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);
if (function_exists('mail')) $sent = @mail(MAIL_TO, $subject, $text, $headers);

if (TELEGRAM_TOKEN !== '' && TELEGRAM_CHAT !== '') {
    $ctx = stream_context_create(['http' => [
        'method' => 'POST', 'timeout' => 6,
        'header' => "Content-Type: application/json\r\n",
        'content' => json_encode(['chat_id' => TELEGRAM_CHAT, 'text' => "🦷 Нова заявка\n" . $text], JSON_UNESCAPED_UNICODE),
    ]]);
    $tg = @file_get_contents('https://api.telegram.org/bot' . TELEGRAM_TOKEN . '/sendMessage', false, $ctx);
    $sent = $sent || ($tg !== false);
}

$sent ? out(true) : out(false, 'send', 500);
