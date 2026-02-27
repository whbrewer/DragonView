/**
 * Created by yarden on 1/30/15.
 */

define(function(require) {
  'use strict';


  var d3 = require('d3');
  var radio = require('radio');
  var compare = require('./compare');
  var Run = require('./run');

  var tabs = new Map();

  compare.on('selected', onSelect);
  window.addEventListener('resize', function() {
    var s = getSize('#outer');
    compare.resize([s[0]-200, s[1]]);
  });


  window.dispatchEvent(new Event('resize'));

  function onSelect(selection) {
    var tab = tabs.get(selection.key);
    if (!tab) {
      tab = {window: null, run: Run() };
      tabs.set(selection.key, tab);
    }
    if (!tab.window || tab.window.closed) {
      tab.window = window.open('run.html', selection.key);
      tab.window.addEventListener('load', function() { tab.run.init(selection, tab.window); });
    } else {
      tab.window.focus();
    }
  }



  function getSize(el) {
    var d3el = d3.select(el);
    return [parseInt(d3el.style('width')), parseInt(d3el.style('height'))];
  }
});

