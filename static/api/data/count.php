<?php
// Shared by the counters. Lives in data/, whose .htaccess keeps the web from running it directly.
declare(strict_types=1);
// A warning printed before the status line would turn a 500 into a 200 and show the server path.
ini_set('display_errors', '0');

function only_post(): void
{
	if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
		header('Allow: POST');
		http_response_code(405);
		exit;
	}
}

function fail(int $status): never
{
	http_response_code($status);
	exit;
}

/** Applies $add to this month's counts in data/$name.json, then answers 204. */
function bump(string $name, callable $add): never
{
	$file = __DIR__ . "/$name.json";
	// A separate lock file: the counts file itself is replaced by rename below, so a lock on it would not hold.
	$lock = fopen(__DIR__ . "/$name.lock", 'c');
	if ($lock === false || !flock($lock, LOCK_EX)) fail(500);
	$saved = is_file($file) ? file_get_contents($file) : '{}';
	$counts = is_string($saved) ? json_decode($saved, true) : null;
	// An unreadable file is left alone rather than overwritten with a fresh count.
	if (!is_array($counts)) fail(500);
	$month = gmdate('Y-m');
	$counts[$month] = $add($counts[$month] ?? []);
	$json = json_encode($counts, JSON_PRETTY_PRINT);
	// Written whole to a temporary file, then renamed over the counts: a full disk or a failed write leaves the past counts intact.
	$tmp = "$file.tmp";
	if ($json === false || file_put_contents($tmp, $json) !== strlen($json) || !rename($tmp, $file)) fail(500);
	fail(204);
}

/** Prints data/$name.json as {"total": all months added up, "months": as stored}. */
function totals(string $name): never
{
	header('Content-Type: application/json');
	header('Cache-Control: no-store');
	// bump() replaces the file by rename, so a read always sees a whole file.
	$saved = @file_get_contents(__DIR__ . "/$name.json");
	$months = is_string($saved) ? json_decode($saved, true) : null;
	if (!is_array($months)) $months = [];
	ksort($months);
	$total = [];
	$add = function (array &$into, array $from) use (&$add): void {
		foreach ($from as $key => $value) {
			if (is_array($value)) {
				$into[$key] ??= [];
				$add($into[$key], $value);
			} else {
				$into[$key] = ($into[$key] ?? 0) + $value;
			}
		}
	};
	foreach ($months as $month) if (is_array($month)) $add($total, $month);
	echo json_encode(['total' => $total ?: new stdClass(), 'months' => $months ?: new stdClass()], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
	exit;
}
