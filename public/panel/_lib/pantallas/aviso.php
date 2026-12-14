<?php
// Aviso temporal de la web (vacaciones, último día de envío, cierre por inventario…).
// Se guarda en src/data/aviso.json y sale en la cabecera de todas las páginas, en su idioma.
// Con "Hasta" relleno, el aviso desaparece solo al pasar ese día, aunque nadie vuelva a publicar.
const AVISO_FILE = 'src/data/aviso.json';
$gh = github();
$raw = $gh->read(AVISO_FILE);
$av = array_merge(['activo' => false, 'hasta' => '', 'es' => '', 'en' => '', 'it' => ''], $raw ? (json_decode($raw, true) ?: []) : []);
$errores = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_csrf();
    $limpia = function ($k) { return trim(preg_replace('/\s+/', ' ', (string) ($_POST[$k] ?? ''))); };
    $nuevo = [
        'activo' => isset($_POST['activo']),
        'hasta' => $limpia('hasta'),
        'es' => $limpia('es'),
        'en' => $limpia('en'),
        'it' => $limpia('it'),
    ];
    if ($nuevo['hasta'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $nuevo['hasta'])) $errores[] = 'La fecha "Hasta" no es válida.';
    if ($nuevo['activo'] && $nuevo['es'] === '') $errores[] = 'Para mostrar el aviso hace falta al menos el texto en español.';
    foreach (['es', 'en', 'it'] as $l) if (mb_len($nuevo[$l]) > 160) $errores[] = 'El texto (' . strtoupper($l) . ') no puede pasar de 160 caracteres.';
    if (preg_match('/\b(Pikos?|PiKo|pico)\b/u', $nuevo['es'])) $errores[] = 'El producto se escribe siempre "PIKO".';
    $av = $nuevo;
    if (!$errores) {
        $json = json_encode($nuevo, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
        flash(save_and_publish([AVISO_FILE => ['text' => $json]], $nuevo['activo'] ? 'Aviso: ' . $nuevo['es'] : 'Aviso: quitado'));
        redirect(url('aviso'));
    }
}

layout_start('Aviso de la web', 'aviso');
?>
<h1>Aviso de la web</h1>
<p class="lead">Una línea en la cabecera de todas las páginas: vacaciones, último día de envío, cierre por inventario… Sale en el idioma de cada página; si falta la traducción, se muestra en español.</p>
<?php foreach ($errores as $er): ?><p class="flash flash--error" role="alert"><?= e($er) ?></p><?php endforeach; ?>
<form method="post" action="<?= e(url('aviso')) ?>" class="form card">
  <?= csrf_field() ?>
  <label class="check"><input type="checkbox" name="activo" value="1"<?= $av['activo'] ? ' checked' : '' ?>> Mostrar el aviso en la web</label>
  <label>Texto en español
    <input name="es" value="<?= e($av['es']) ?>" maxlength="160" data-count="160" placeholder="Cerramos por vacaciones del 23/12 al 6/1. Últimos envíos el 19/12.">
  </label>
  <label>Texto en inglés
    <input name="en" value="<?= e($av['en']) ?>" maxlength="160" data-count="160">
  </label>
  <label>Texto en italiano
    <input name="it" value="<?= e($av['it']) ?>" maxlength="160" data-count="160">
  </label>
  <label>Hasta (incluido)
    <input type="date" name="hasta" value="<?= e($av['hasta']) ?>" aria-describedby="h-hasta">
  </label>
  <p class="hint" id="h-hasta">Opcional. Pasado ese día, el aviso deja de verse solo.</p>
  <div class="actions"><button class="btn btn--sand" type="submit">Guardar y publicar</button></div>
</form>
<?php layout_end();
