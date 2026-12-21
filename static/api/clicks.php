<?php
// The totals counted by click.php. Aggregate numbers only, so the page is public.
declare(strict_types=1);

header('Content-Type: application/json');
header('Cache-Control: no-store');
$file = @fopen(__DIR__ . '/data/counts.json', 'r');
// A shared lock, so a read never lands between click.php's truncate and its write.
echo $file && flock($file, LOCK_SH) ? (stream_get_contents($file) ?: '{}') : '{}';
