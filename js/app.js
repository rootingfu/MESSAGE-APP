document.addEventListener('DOMContentLoaded', () => {
  router.addRoute('login', templates.login);
  router.addRoute('friends', templates.friends);
  router.addRoute('chat', templates.chat);
  router.addRoute('map', templates.map);
  router.addRoute('profile', templates.profile);

  router.navigate();
});
