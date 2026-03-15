const { withAndroidManifest, withInfoPlist, createRunOncePlugin } = require('@expo/config-plugins');

const pkg = require('./package.json');

const withAlivcPlayerRn = (config, props = {}) => {
  // Add Android permissions
  config = withAndroidManifest(config, (config) => {
    const androidManifest = config.modResults.manifest;

    if (!androidManifest['uses-permission']) {
      androidManifest['uses-permission'] = [];
    }

    const permissions = [
      'android.permission.INTERNET',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.ACCESS_NETWORK_STATE'
    ];

    permissions.forEach(permission => {
      const existingPermission = androidManifest['uses-permission'].find(
        (p) => p.$['android:name'] === permission
      );
      if (!existingPermission) {
        androidManifest['uses-permission'].push({
          $: { 'android:name': permission },
        });
      }
    });

    return config;
  });

  // Add iOS Info.plist if needed (e.g. AlivcEnv or License config can be added here)
  config = withInfoPlist(config, (config) => {
    // Add any required property, e.g., if you have LicenseKey or AlivcEnv from props
    if (props.licenseKey) {
      config.modResults['AlivcLicenseKey'] = props.licenseKey;
    }
    if (props.licenseFile) {
      config.modResults['AlivcLicenseFile'] = props.licenseFile;
    }
    return config;
  });

  return config;
};

module.exports = createRunOncePlugin(withAlivcPlayerRn, pkg.name, pkg.version);
