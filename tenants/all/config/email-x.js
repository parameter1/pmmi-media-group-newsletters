const EmailXConfiguration = require('@mindful-web/marko-newsletters-email-x/config');

const config = new EmailXConfiguration('https://delivery.mindfulcms.com/pmmi/default/compat/email-banner');

config
  .setAdUnits('pw-daily', [
    {
      name: 'bottom-audience-banner',
      id: '6b22c461b6bee8136f99b9c7',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('pfw-daily', [
    {
      name: 'bottom-audience-banner',
      id: '6555171dfb8ee31c201d1b1e',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('oem-daily', [
    {
      name: 'bottom-audience-banner',
      id: '65563dfe32f5063de47a8aea',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('hcp-daily', [
    {
      name: 'bottom-audience-banner',
      id: '65563efefb8ee325eb1d1c03',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('cmp-daily', [
    {
      name: 'bottom-audience-banner',
      id: '65776e28fb8ee314971d203b',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('pw-new-issue', [
    {
      name: 'bottom-audience-banner',
      id: '6b22c495ad835ba81556837d',
      width: 560,
      height: 127,
    },
  ])
  .setAdUnits('pmg-sustainable-packaging', [
    {
      name: 'bottom-audience-banner',
      id: '664e260d25edd934c87eaf96',
      width: 560,
      height: 127,
    },
  ]);

module.exports = config;
