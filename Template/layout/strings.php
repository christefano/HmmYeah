<?php
// e() is core's translator with no HTML escaping. The JS sets these with textContent, and json_encode keeps the script tag safe.
// The two '%s' arguments keep the placeholders for the script to fill in.
?>
<script type="application/json" id="hmmyeah-strings"><?= json_encode(array(
    'hint' => e('H:mm and decimal supported'),
    'showHint' => $this->app->config('hmmyeah_show_hint', '1') !== '0',
    'error' => e('Enter hours and two minute digits from 00 to 59, for example 1:25.'),
    'done' => e('%s is %s hours.', '%s', '%s'),
), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE) ?></script>
