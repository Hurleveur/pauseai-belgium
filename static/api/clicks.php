<?php
// The totals counted by click.php. Aggregate numbers only, so the page is public.
declare(strict_types=1);

header('Content-Type: application/json');
header('Cache-Control: no-store');
// click.php replaces the file by rename, so a read always sees a whole file.
$saved = @file_get_contents(__DIR__ . '/data/counts.json');
echo $saved ?: '{}';
