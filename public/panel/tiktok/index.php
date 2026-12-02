<?php
// Vuelta de TikTok tras "Conectar TikTok". TikTok exige una dirección de retorno sin parámetros: /panel/tiktok/
$_GET['p'] = 'tiktok';
$_GET['vuelta'] = '1';
require __DIR__ . '/../index.php';
