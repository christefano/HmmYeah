<?php

namespace Kanboard\Plugin\HmmYeah\Controller;

use Kanboard\Controller\BaseController;

/**
 * The HmmYeah settings page. Admins only (see Plugin.php).
 */
class HmmYeahSettingsController extends BaseController
{
    const SHOW_HINT = 'hmmyeah_show_hint';

    public function index()
    {
        $this->response->html($this->helper->layout->config('HmmYeah:settings/index', array(
            'title' => t('Settings').' &gt; HmmYeah',
            'show_hint' => $this->configModel->get(self::SHOW_HINT, '1') !== '0',
        )));
    }

    public function save()
    {
        $this->checkCSRFForm();
        $values = $this->request->getValues();
        $show = isset($values['show_hint']) && $values['show_hint'] === '1';

        if ($this->configModel->save(array(self::SHOW_HINT => $show ? '1' : '0'))) {
            $this->flash->success(t('Settings saved successfully.'));
        } else {
            $this->flash->failure(t('Unable to save your settings.'));
        }

        $this->response->redirect($this->helper->url->to('HmmYeahSettingsController', 'index', array('plugin' => 'HmmYeah')));
    }
}
