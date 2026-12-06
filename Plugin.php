<?php

namespace Kanboard\Plugin\HmmYeah;

use Kanboard\Core\Plugin\Base;
use Kanboard\Core\Security\Role;
use Kanboard\Core\Translator;

class Plugin extends Base
{
    public function initialize()
    {
        $this->hook->on('template:layout:css', array('template' => 'plugins/HmmYeah/Assets/css/hmmyeah.css'));
        $this->hook->on('template:layout:js', array('template' => 'plugins/HmmYeah/Assets/js/hmmyeah.js'));
        $this->template->hook->attach('template:layout:bottom', 'HmmYeah:layout/strings');

        // The settings page (helptext on or off). Admins only, like core's own settings pages.
        $this->applicationAccessMap->add('HmmYeahSettingsController', '*', Role::APP_ADMIN);
        $this->route->addRoute('/settings/hmmyeah', 'HmmYeahSettingsController', 'index', 'HmmYeah');
        $this->template->hook->attach('template:config:sidebar', 'HmmYeah:hook/config_sidebar');
    }

    /**
     * Runs after every plugin's initialize(), when the current language is known.
     */
    public function onStartup()
    {
        Translator::load($this->languageModel->getCurrentLanguage(), __DIR__ . '/Locale');
    }

    public function getPluginName()
    {
        return 'HmmYeah';
    }

    public function getPluginDescription()
    {
        return t('Converts task estimates and time spent from hours and minutes into decimal hours.');
    }

    public function getPluginAuthor()
    {
        return 'Christefano Reyes';
    }

    public function getPluginVersion()
    {
        return '1.0.0';
    }

    public function getPluginHomepage()
    {
        return '';  // set when the plugin has a published home
    }

    public function getCompatibleVersion()
    {
        return '>=1.2.0';
    }
}
