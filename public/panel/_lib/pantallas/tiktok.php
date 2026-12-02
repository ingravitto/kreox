<?php
// TikTok: conecta la cuenta @kreox.es (una sola vez) para que la web muestre sola los últimos vídeos.
// Guarda el acceso como secreto de GitHub (TIKTOK_REFRESH_TOKEN) y lanza el workflow "Vídeos de TikTok".
$tt = config()['tiktok'] ?? ['client_key' => '', 'client_secret' => ''];
$site = rtrim((string) config()['site_url'], '/');
$redirect = $site . '/panel/tiktok/';
$listo = $tt['client_key'] !== '' && $tt['client_secret'] !== '';

function tiktok_post(string $url, array $fields): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => http_build_query($fields), CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded']]);
    $raw = curl_exec($ch);
    curl_close($ch);
    return is_string($raw) ? (json_decode($raw, true) ?: []) : [];
}

function tt_state_file(string $state): string { return cache_dir() . '/tt-state-' . preg_replace('/[^a-f0-9]/', '', $state) . '.json'; }
function tt_page(string $title, string $html): void
{
    layout_start($title);
    echo '<section class="card narrow"><h1>' . e($title) . '</h1>' . $html . '<p><a class="btn" href="' . e(url('tiktok')) . '">Volver al panel</a></p></section>';
    layout_end();
    exit;
}

// 1) Empezar (con sesión iniciada): se guarda un código de un solo uso y se va a TikTok a pedir permiso.
if ($listo && user() && isset($_GET['conectar'])) {
    $state = bin2hex(random_bytes(16));
    file_put_contents(tt_state_file($state), json_encode(['exp' => time() + 900, 'user' => user()]));
    redirect('https://www.tiktok.com/v2/auth/authorize/?' . http_build_query([
        'client_key' => $tt['client_key'], 'scope' => 'user.info.basic,video.list', 'response_type' => 'code',
        'redirect_uri' => $redirect, 'state' => $state,
    ]));
}

// 2) Vuelta de TikTok. La cookie del panel es SameSite=Strict y no llega desde tiktok.com:
//    se valida con el código de un solo uso guardado en el servidor, y se responde sin redirigir.
if (isset($_GET['vuelta'])) {
    $state = (string) ($_GET['state'] ?? '');
    $f = tt_state_file($state);
    $ok = $listo && $state !== '' && is_file($f) && ((json_decode((string) file_get_contents($f), true)['exp'] ?? 0) > time());
    if (is_file($f)) @unlink($f);
    if (!$ok) tt_page('No se ha podido conectar', '<p>La conexión con TikTok ha caducado o no es válida. Vuelve a pulsar «Conectar TikTok».</p>');
    if (isset($_GET['error'])) tt_page('TikTok no ha dado permiso', '<p>' . e((string) ($_GET['error_description'] ?? $_GET['error'])) . '</p>');
    $tok = tiktok_post('https://open.tiktokapis.com/v2/oauth/token/', [
        'client_key' => $tt['client_key'], 'client_secret' => $tt['client_secret'], 'code' => (string) ($_GET['code'] ?? ''),
        'grant_type' => 'authorization_code', 'redirect_uri' => $redirect,
    ]);
    if (empty($tok['refresh_token'])) tt_page('No se ha podido conectar', '<p>TikTok no ha devuelto el acceso: ' . e((string) ($tok['error_description'] ?? $tok['error'] ?? 'respuesta vacía')) . '</p>');
    try {
        $gh = github();
        $gh->setSecret('TIKTOK_REFRESH_TOKEN', (string) $tok['refresh_token']);
        $gh->dispatchPlain('tiktok.yml');
        tt_page('TikTok conectado', '<p>En unos minutos los últimos vídeos de @kreox.es aparecen en la web, y a partir de ahora se actualizan solos cada día.</p>');
    } catch (Throwable $ex) {
        // Sin permiso para guardar secretos: se muestra una vez para guardarlo a mano en GitHub.
        tt_page('Último paso: guarda el acceso en GitHub', '<p class="flash flash--error" role="alert">No se ha podido guardar automáticamente (' . e($ex->getMessage()) . ').</p><ol class="steps">'
            . '<li>Copia este código (no lo compartas):<br><textarea readonly rows="3" style="width:100%">' . e((string) $tok['refresh_token']) . '</textarea></li>'
            . '<li>En GitHub → Settings → Secrets and variables → Actions → <em>New repository secret</em>, nombre <code>TIKTOK_REFRESH_TOKEN</code>, pega el código y guarda.</li>'
            . '<li>Para que se guarde solo la próxima vez, da al token del panel (<code>PANEL_GITHUB_TOKEN</code>) el permiso <strong>Secrets: Read and write</strong>.</li>'
            . '<li>Vuelve al panel y pulsa <strong>Actualizar ahora</strong> en TikTok.</li></ol>');
    }
}
if (!user()) redirect(url('entrar'));

// Botón "Actualizar ahora".
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_csrf();
    github()->dispatchPlain('tiktok.yml');
    flash('Actualización de TikTok lanzada. Si hay vídeos nuevos, la web se publica sola en unos minutos.');
    redirect(url('tiktok'));
}

$json = null;
try { $json = json_decode((string) github()->read('src/data/tiktok.json'), true); } catch (Throwable $ex) { }
$videos = $json['videos'] ?? [];

layout_start('TikTok', 'tiktok');
?>
<div class="head">
  <div><h1>TikTok</h1><p class="muted">Los vídeos de <strong>@kreox.es</strong> aparecen solos en la portada de la web: cada día se comprueba si hay alguno nuevo.</p></div>
  <?php if ($listo): ?><form method="post" action="<?= e(url('tiktok')) ?>"><?= csrf_field() ?><button class="btn" type="submit">Actualizar ahora</button></form><?php endif; ?>
</div>

<?php if (!$listo): ?>
  <section class="card">
    <h2>Conecta TikTok (una sola vez)</h2>
    <ol class="steps">
      <li>Crea una app en <a href="https://developers.tiktok.com/apps" target="_blank" rel="noopener">TikTok for Developers</a> con <strong>Login Kit</strong> y <strong>Display API</strong> (ámbitos <code>user.info.basic</code> y <code>video.list</code>).</li>
      <li>En Login Kit, como <em>Redirect URI</em> pon <code><?= e($redirect) ?></code><?= $site !== 'https://kreox.es' ? ' (y también <code>https://kreox.es/panel/tiktok/</code>)' : '' ?>.</li>
      <li>En <em>Sandbox</em>, añade la cuenta <strong>@kreox.es</strong> como usuario de prueba (así no hace falta que TikTok revise la app).</li>
      <li>En GitHub, añade los secretos <code>TIKTOK_CLIENT_KEY</code> y <code>TIKTOK_CLIENT_SECRET</code> de la app, y da al token del panel el permiso <strong>Secrets: Read and write</strong>. Después publica la web.</li>
      <li>Vuelve aquí y pulsa <strong>Conectar TikTok</strong>.</li>
    </ol>
  </section>
<?php else: ?>
  <section class="card">
    <h2><?= $videos ? 'Conectado' : 'Listo para conectar' ?></h2>
    <p class="muted"><?= $videos ? count($videos) . ' vídeos en la web · última actualización ' . e((string) ($json['updated'] ?? '')) : 'Inicia sesión con la cuenta de TikTok @kreox.es y acepta el permiso para leer sus vídeos públicos.' ?></p>
    <p><a class="btn btn--sand" href="<?= e(url('tiktok', ['conectar' => 1])) ?>"><?= $videos ? 'Volver a conectar TikTok' : 'Conectar TikTok' ?></a></p>
  </section>
<?php endif; ?>

<?php if ($videos): ?>
<section class="block">
  <h2>En la web ahora</h2>
  <div class="table-wrap"><table class="table">
    <caption class="sr">Vídeos de TikTok publicados en la web</caption>
    <thead><tr><th scope="col">Fecha</th><th scope="col">Vídeo</th></tr></thead>
    <tbody><?php foreach ($videos as $v): ?><tr><td><?= e($v['date']) ?></td><td><a href="<?= e($v['url']) ?>" target="_blank" rel="noopener"><?= e($v['title'] ?: 'Ver vídeo') ?><span class="sr"> (se abre en una nueva pestaña)</span></a></td></tr><?php endforeach; ?></tbody>
  </table></div>
</section>
<?php endif;
layout_end();
