RecipeViewerEvents.removeEntries('item', e => {
  e.remove(/^opposing_force:.+_spawn_egg$/);
  e.remove(/^opposing_force:shot_.+_bullet$/);
  e.remove('opposing_force:disabled_laser_blade');
});
