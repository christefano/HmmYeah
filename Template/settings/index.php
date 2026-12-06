<div class="page-header">
    <h2><i class="fa fa-clock-o fa-fw" aria-hidden="true"></i> HmmYeah</h2>
</div>

<form class="hmmyeah-settings" method="post" action="<?= $this->url->href('HmmYeahSettingsController', 'save', array('plugin' => 'HmmYeah')) ?>" autocomplete="off">
    <?= $this->form->csrf() ?>

    <fieldset>
        <legend><?= t('Helptext') ?></legend>
        <input type="hidden" name="show_hint" value="0">
        <label for="hmmyeah-show-hint">
            <input type="checkbox" id="hmmyeah-show-hint" name="show_hint" value="1" <?= $show_hint ? 'checked' : '' ?>>
            <?= t('Show helptext on Time spent and Original estimate fields') ?>
        </label>
        <p class="form-help"><?= t('The helptext reads "H:mm and decimal supported". Conversion works the same with it off.') ?></p>
    </fieldset>

    <div class="form-actions">
        <button type="submit" class="btn btn-blue"><?= t('Save') ?></button>
    </div>
</form>
