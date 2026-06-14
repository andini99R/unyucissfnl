(function () {
  'use strict';

  /* ================= TEMPLATE DATA - SEPARATED LAYOUTS & BACKGROUNDS ================= */

  const layouts = {
    layout_1_base: {
      id: 'layout_1_base',
      name: 'Single Center',
      photoCount: 1,
      canvasWidth: 1748,
      canvasHeight: 1240,
      slots: [{ x: 90, y: 80, width: 1600, height: 1170 }]
    },
    layout_2_base: {
      id: 'layout_2_base',
      name: '2 Foto',
      photoCount: 2,
      canvasWidth: 1240,
      canvasHeight: 1748,
      slots: [
        { x: 110, y: 125, width: 998, height: 684 },
        { x: 110, y: 835, width: 998, height: 684 }
      ]
    },
    layout_3_base: {
      id: 'layout_3_base',
      name: '3 Horizontal',
      photoCount: 3,
      canvasWidth: 600,
      canvasHeight: 1800,
      slots: [
        { x: 60, y: 60, width: 500, height: 450 },
        { x: 60, y: 600, width: 500, height: 450 },
        { x: 60, y: 1125, width: 500, height: 450 }
      ]
    },
    layout_3_koran: {
      id: 'layout_3_koran',
      name: 'Koran A4 (3 Foto)',
      photoCount: 3,
      canvasWidth: 2480,
      canvasHeight: 3508,
      slots: [
        { x: 140, y: 2700, width: 799, height: 495 },
        { x: 150, y: 1080, width: 2180, height: 1200 },
        { x: 1660, y: 2510, width: 670, height: 400 }
      ]
    },
    
    layout_6_base: {
      id: 'layout_6_base',
      name: '3x2 Grid',
      photoCount: 6,
      canvasWidth: 1800,
      canvasHeight: 2700,
      slots: [
        { x: 105, y: 165, width: 750, height: 630 },
        { x: 950, y: 165, width: 760, height: 630 },
        { x: 105, y: 825, width: 750, height: 630 },
        { x: 950, y: 825, width: 760, height: 630 },
        { x: 105, y: 1485, width: 750, height: 630 },
        { x: 950, y: 1485, width: 760, height: 630 }
      ]
    },

    layout_4_base: {
      id: 'layout_4_base',
      name: 'Ganci',
      photoCount: 3,
      canvasWidth: 600,
      canvasHeight: 1800,
      slots: [
        { x: 60, y: 60, width: 480, height: 360 },
        { x: 60, y: 480, width: 480, height: 360 },
        { x: 60, y: 900, width: 480, height: 360 }
      ]
    },
    layout_4_vertical: {
      id: 'layout_4_vertical',
      name: '4 Vertical',
      photoCount: 4,
      canvasWidth: 5433,
      canvasHeight: 6378,
      slots: [
        { x: 240, y: 370, width: 2400, height: 2550},
        { x: 2850, y: 370, width: 2400, height: 2550 },
        { x: 200, y: 2880, width: 2400, height: 2550 },
        { x: 2850, y: 2880, width: 2400, height: 2550 }
      ]
    }
  };

  const backgrounds = {
    1: [
      { id: "bg_1_1", name: "Frame 1", frame: "templates/template01/1_1.PNG" },
      { id: "bg_1_2", name: "Frame 2", frame: "templates/template01/1_2.PNG" },
      { id: "bg_1_3", name: "Frame 3", frame: "templates/template01/1_3.PNG" },
      { id: "bg_1_4", name: "Frame 4", frame: "templates/template01/1_4.PNG" },
      { id: "bg_1_5", name: "Frame 5", frame: "templates/template01/1_5.PNG" },
      { id: "bg_1_6", name: "Frame 6", frame: "templates/template01/1_6.PNG" },
      { id: "bg_1_7", name: "Frame 7", frame: "templates/template01/1_7.PNG" },
      { id: "bg_1_8", name: "Frame 8", frame: "templates/template01/1_8.PNG" },
      { id: "bg_1_9", name: "Frame 9", frame: "templates/template01/1_9.PNG" },
      { id: "bg_1_10", name: "Frame 10", frame: "templates/template01/1_A.PNG" }
    ],
    2: [
      { id: "bg_2_1", name: "Frame 1", frame: "templates/template02/2_1.PNG" },
      { id: "bg_2_2", name: "Frame 2", frame: "templates/template02/2_2.PNG" },
      { id: "bg_2_3", name: "Frame 3", frame: "templates/template02/2_3.PNG" },
      { id: "bg_2_4", name: "Frame 4", frame: "templates/template02/2_4.PNG" },
      { id: "bg_2_5", name: "Frame 5", frame: "templates/template02/2_5.PNG" },
      { id: "bg_2_6", name: "Frame 6", frame: "templates/template02/2_6.PNG" },
      { id: "bg_2_7", name: "Frame 7", frame: "templates/template02/2_7.PNG" },
      { id: "bg_2_8", name: "Frame 8", frame: "templates/template02/2_8.PNG" },
      { id: "bg_2_9", name: "Frame 9", frame: "templates/template02/2_9.PNG" },
      { id: "bg_2_10", name: "Frame 10", frame: "templates/template02/2_10.PNG" },
      { id: "bg_2_11", name: "Frame 11", frame: "templates/template02/2_11.PNG" },
        { id: "bg_2_12", name: "Frame 12", frame: "templates/template02/2_12.PNG" },
        { id: "bg_2_13", name: "Frame 13", frame: "templates/template02/2_13.PNG" },
        { id: "bg_2_14", name: "Frame 14", frame: "templates/template02/2_14.PNG" },
        { id: "bg_2_15", name: "Frame 15", frame: "templates/template02/2_15.PNG" },
        { id: "bg_2_16", name: "Frame 16", frame: "templates/template02/2_16.PNG" },
         { id: "bg_2_17", name: "Frame 17", frame: "templates/template02/2_17.PNG" },
        { id: "bg_2_18", name: "Frame 18", frame: "templates/template02/2_18.PNG" },
        { id: "bg_2_19", name: "Frame 19", frame: "templates/template02/2_19.PNG" },
        { id: "bg_2_20", name: "Frame 20", frame: "templates/template02/2_20.PNG" },
        { id: "bg_2_21", name: "Frame 21", frame: "templates/template02/2_21.PNG" },
        { id: "bg_2_22", name: "Frame 22", frame: "templates/template02/2_22.PNG" },
          { id: "bg_2_23", name: "Frame 23", frame: "templates/template02/2_23.PNG" }
    ],
    3: [
      { id: "bg_3_1", name: "Frame 1", frame: "templates/template03/ungu.png" },
      { id: "bg_3_2", name: "Frame 2", frame: "templates/template03/3_2.PNG" },
      { id: "bg_3_3", name: "Frame 3", frame: "templates/template03/3_3.PNG" },
      { id: "bg_3_4", name: "Frame 4", frame: "templates/template03/3_4.PNG" },
      { id: "bg_3_5", name: "Frame 5", frame: "templates/template03/3_5.PNG" },
      { id: "bg_3_6", name: "Frame 6", frame: "templates/template03/3_6.PNG" },
      { id: "bg_3_7", name: "Frame 7", frame: "templates/template03/3_7.PNG" },
      { id: "bg_3_8", name: "Frame 8", frame: "templates/template03/3_8.PNG" },
      { id: "bg_3_9", name: "Frame 9", frame: "templates/template03/3_9.PNG" },
      { id: "bg_3_10", name: "Frame 10", frame: "templates/template03/3_10.PNG" },
      { id: "bg_3_11", name: "Frame 11", frame: "templates/template03/3_11.PNG" },
      { id: "bg_3_12", name: "Frame 12", frame: "templates/template03/3_12.PNG" },
      { id: "bg_3_13", name: "Frame 13", frame: "templates/template03/3_13.PNG" },
      { id: "bg_3_14", name: "Frame 14", frame: "templates/template03/3_14.PNG" },
      { id: "bg_3_15", name: "Frame 15", frame: "templates/template03/3_15.PNG" },
      { id: "bg_3_16", name: "Frame 16", frame: "templates/template03/3_16.PNG" },
      { id: "bg_3_17", name: "Frame 17", frame: "templates/template03/3_17.PNG" },
      { id: "bg_3_18", name: "Frame 18", frame: "templates/template03/3_18.PNG" },
      { id: "bg_3_19", name: "Frame 19", frame: "templates/template03/3_19.PNG" },
      { id: "bg_3_20", name: "Frame 20", frame: "templates/template03/3_20.PNG" },
      { id: "bg_3_21", name: "Kosong", frame: null }
    ],
'layout_3_koran': [
      { id: 'bg_koran_1', name: 'Koran Edisi 1', frame: 'templates/template_koran/koran1.PNG' },
      { id: 'bg_koran_2', name: 'Koran Edisi 2', frame: 'templates/template_koran/koran2.PNG' },
      { id: 'bg_koran_1', name: 'Koran Edisi 3', frame: 'templates/template_koran/koran3.PNG' },
      { id: 'bg_koran_2', name: 'Koran Edisi 4', frame: 'templates/template_koran/koran4.PNG' },
      { id: 'bg_koran_1', name: 'Koran Edisi 5', frame: 'templates/template_koran/koran5.PNG' },
      { id: 'bg_koran_2', name: 'Koran Edisi 6', frame: 'templates/template_koran/koran6.PNG' }
    ],
    'layout_4_base': [
      { id: 'bg_ganci_1', name: 'Ganci', frame: '' }
    ],
    4: [
      { id: 'bg_4_1', name: 'Frame 1', frame: 'templates/template04/4_1.PNG' },
      { id: 'bg_4_2', name: 'Frame 2', frame: 'templates/template04/4_2.PNG' },
      { id: 'bg_4_3', name: 'Frame 3', frame: 'templates/template04/4_3.png' },
      { id: 'bg_4_4', name: 'Frame 4', frame: 'templates/template04/4_4.png' },
      { id: 'bg_4_5', name: 'Frame 5', frame: 'templates/template04/4_5.png' },
      { id: 'bg_4_6', name: 'Frame 6', frame: 'templates/template04/4_6.png' },
      { id: 'bg_4_7', name: 'Frame 7', frame: 'templates/template04/4_7.png' },
      { id: 'bg_4_8', name: 'Frame 8', frame: 'templates/template04/4_8.png' },
      { id: 'bg_4_9', name: 'Frame 9', frame: 'templates/template04/4_9.png' },
      { id: 'bg_4_10', name: 'Frame 10', frame: 'templates/template04/4_10.png' },
      { id: 'bg_4_11', name: 'Frame 11', frame: 'templates/template04/4_11.png' },
      { id: 'bg_4_12', name: 'Frame 12', frame: 'templates/template04/4_12.png' },
      { id: 'bg_4_13', name: 'Frame 13', frame: 'templates/template04/4_13.png' },
      { id: 'bg_4_14', name: 'Frame 14', frame: 'templates/template04/4_14.png' },
      { id: 'bg_4_15', name: 'Frame 15', frame: 'templates/template04/4_15.png' },
      { id: 'bg_4_16', name: 'Frame 16', frame: 'templates/template04/4_16.png' },
      { id: 'bg_4_17', name: 'Frame 17', frame: 'templates/template04/4_17.png' },
      { id: 'bg_4_18', name: 'Frame 18', frame: 'templates/template04/4_18.png' },
      { id: 'bg_4_19', name: 'Frame 19', frame: 'templates/template04/4_19.png' },
      { id: 'bg_4_20', name: 'Frame 20', frame: 'templates/template04/4_20.png' },
      { id: 'bg_4_21', name: 'Frame 21', frame: 'templates/template04/4_21.png' }
    ],
    6: [
      { id: 'bg_6_1', name: 'Frame 1', frame: 'templates/template06/1.png' },
      { id: 'bg_6_2', name: 'Frame 2', frame: 'templates/template06/2.png' },
      { id: 'bg_6_3', name: 'Frame 3', frame: 'templates/template06/3.png' },
      { id: 'bg_6_4', name: 'Frame 4', frame: 'templates/template06/4.png' },
      { id: 'bg_6_5', name: 'Frame 5', frame: 'templates/template06/5.png' },
      { id: 'bg_6_6', name: 'Frame 6', frame: 'templates/template06/6.png' },
      { id: 'bg_6_7', name: 'Frame 7', frame: 'templates/template06/7.png' },
      { id: 'bg_6_8', name: 'Frame 8', frame: 'templates/template06/8.png' },
      { id: 'bg_6_9', name: 'Frame 9', frame: 'templates/template06/9.png' },
      { id: 'bg_6_10', name: 'Frame 10', frame: 'templates/template06/10.png' },
      { id: 'bg_6_11', name: 'Frame 11', frame: 'templates/template06/11.png' },
      { id: 'bg_6_12', name: 'Frame 12', frame: 'templates/template06/12.png' },
      { id: 'bg_6_13', name: 'Frame 13', frame: 'templates/template06/13.png' },
      { id: 'bg_6_14', name: 'Frame 14', frame: 'templates/template06/14.png' },
      { id: 'bg_6_15', name: 'Frame 15', frame: 'templates/template06/15.png' },
      { id: 'bg_6_16', name: 'Frame 16', frame: 'templates/template06/16.png' },
      { id: 'bg_6_17', name: 'Frame 17', frame: 'templates/template06/17.png' },
      { id: 'bg_6_18', name: 'Frame 18', frame: 'templates/template06/18.png' },
      { id: 'bg_6_19', name: 'Frame 19', frame: 'templates/template06/19.png' },
      { id: 'bg_6_20', name: 'Frame 20', frame: 'templates/template06/20.png' },
      { id: 'bg_6_21', name: 'Frame 21', frame: 'templates/template06/21.png' },
      { id: 'bg_6_22', name: 'Frame 22', frame: 'templates/template06/6_21.PNG' },
      { id: 'bg_6_23', name: 'Frame 23', frame: 'templates/template06/6_22.PNG' },
      { id: 'bg_6_24', name: 'Frame 24', frame: 'templates/template06/6_23.PNG' },
      { id: 'bg_6_25', name: 'Frame 25', frame: 'templates/template06/6_24.PNG' },
      { id: 'bg_6_26', name: 'Frame 26', frame: 'templates/template06/6_25.PNG' },
      { id: 'bg_6_27', name: 'Frame 27', frame: 'templates/template06/6_26.PNG' },
      { id: 'bg_6_28', name: 'Frame 28', frame: 'templates/template06/6_27.PNG' },
      { id: 'bg_6_29', name: 'Frame 29', frame: 'templates/template06/6_28.PNG' },
      { id: 'bg_6_30', name: 'Frame 30', frame: 'templates/template06/6_29.PNG' },
      { id: 'bg_6_41', name: 'Frame 41', frame: 'templates/template06/6_40.PNG' },
      { id: 'bg_6_42', name: 'Frame 42', frame: 'templates/template06/6_41.PNG' },
      { id: 'bg_6_43', name: 'Frame 43', frame: 'templates/template06/6_42.PNG' },
      { id: 'bg_6_44', name: 'Frame 44', frame: 'templates/template06/6_43.PNG' },
      { id: 'bg_6_45', name: 'Frame 45', frame: 'templates/template06/6_44.PNG' },
      { id: 'bg_6_46', name: 'Frame 46', frame: 'templates/template06/6_45.PNG' },
      { id: 'bg_6_47', name: 'Frame 47', frame: 'templates/template06/6_74.PNG' },
      { id: 'bg_6_48', name: 'Frame 48', frame: 'templates/template06/6_47.PNG' },
      { id: 'bg_6_49', name: 'Frame 49', frame: 'templates/template06/6_48.PNG' },
      { id: 'bg_6_50', name: 'Frame 50', frame: 'templates/template06/6_49.PNG' },
      { id: 'bg_6_51', name: 'Frame 51', frame: 'templates/template06/6_50.PNG' },
      { id: 'bg_6_52', name: 'Frame 52', frame: 'templates/template06/6_51.PNG' },
      { id: 'bg_6_53', name: 'Frame 53', frame: 'templates/template06/6_52.PNG' },
      { id: 'bg_6_54', name: 'Frame 54', frame: 'templates/template06/6_53.PNG' },
      { id: 'bg_6_55', name: 'Frame 55', frame: 'templates/template06/6_54.PNG' },
      { id: 'bg_6_56', name: 'Frame 56', frame: 'templates/template06/6_55.PNG' },
      { id: 'bg_6_57', name: 'Frame 57', frame: 'templates/template06/6_56.PNG' },
      { id: 'bg_6_58', name: 'Frame 58', frame: 'templates/template06/6_57.PNG' },
      { id: 'bg_6_59', name: 'Frame 59', frame: 'templates/template06/6_58.PNG' },
      { id: 'bg_6_60', name: 'Frame 60', frame: 'templates/template06/6_59.PNG' },
      { id: 'bg_6_61', name: 'Frame 61', frame: 'templates/template06/6_60.PNG' },
      { id: 'bg_6_62', name: 'Frame 62', frame: 'templates/template06/6_61.PNG' },
      { id: 'bg_6_63', name: 'Frame 63', frame: 'templates/template06/6_62.PNG' },
      { id: 'bg_6_64', name: 'Frame 64', frame: 'templates/template06/6_63.PNG' },
      { id: 'bg_6_65', name: 'Frame 65', frame: 'templates/template06/6_64.PNG' },
      { id: 'bg_6_66', name: 'Frame 66', frame: 'templates/template06/6_65.PNG' },
      { id: 'bg_6_68', name: 'Frame 68', frame: 'templates/template06/6_67.PNG' },
      { id: 'bg_6_69', name: 'Frame 69', frame: 'templates/template06/6_68.PNG' },
      { id: 'bg_6_70', name: 'Frame 70', frame: 'templates/template06/6_69.PNG' },
      { id: 'bg_6_71', name: 'Frame 71', frame: 'templates/template06/6_70.PNG' },
      { id: 'bg_6_72', name: 'Frame 72', frame: 'templates/template06/6_71.PNG' },
      { id: 'bg_6_73', name: 'Frame 73', frame: 'templates/template06/6_72.PNG' },
      { id: 'bg_6_74', name: 'Frame 74', frame: 'templates/template06/6_73.PNG' },
      { id: 'bg_6_75', name: 'Frame 75', frame: 'templates/template06/6_74.PNG' },
      { id: 'bg_6_76', name: 'Frame 76', frame: 'templates/template06/6_75.PNG' },
      { id: 'bg_6_77', name: 'Frame 77', frame: 'templates/template06/6_76.PNG' },
      { id: 'bg_6_78', name: 'Frame 78', frame: 'templates/template06/6_77.PNG' },
      { id: 'bg_6_79', name: 'Frame 79', frame: 'templates/template06/6_78.PNG' },
      { id: 'bg_6_80', name: 'Frame 80', frame: 'templates/template06/6_79.PNG' },
      { id: 'bg_6_81', name: 'Frame 81', frame: 'templates/template06/6_80.PNG' },
      { id: 'bg_6_82', name: 'Frame 82', frame: 'templates/template06/6_81.PNG' },
      { id: 'bg_6_83', name: 'Frame 83', frame: 'templates/template06/6_82.PNG' },
      { id: 'bg_6_84', name: 'Frame 84', frame: 'templates/template06/6_83.PNG' },
      { id: 'bg_6_85', name: 'Frame 85', frame: 'templates/template06/6_84.PNG' },
      { id: 'bg_6_86', name: 'Frame 86', frame: 'templates/template06/6_85.PNG' },
      { id: 'bg_6_87', name: 'Frame 87', frame: 'templates/template06/6_86.PNG' },
      { id: 'bg_6_88', name: 'Frame 88', frame: 'templates/template06/6_87.PNG' },
      { id: 'bg_6_89', name: 'Frame 89', frame: 'templates/template06/6_88.PNG' },
      { id: 'bg_6_90', name: 'Frame 90', frame: 'templates/template06/6_89.PNG' },
      { id: 'bg_6_91', name: 'Frame 91', frame: 'templates/template06/6_90.PNG' },
      { id: 'bg_6_92', name: 'Frame 92', frame: 'templates/template06/6_91.PNG' },
      { id: 'bg_6_93', name: 'Frame 93', frame: 'templates/template06/6_92.PNG' },
      { id: 'bg_6_94', name: 'Frame 94', frame: 'templates/template06/6_93.PNG' },
      { id: 'bg_6_95', name: 'Frame 95', frame: 'templates/template06/6_94.PNG' },
      { id: 'bg_6_96', name: 'Frame 96', frame: 'templates/template06/6_95.PNG' },
      { id: 'bg_6_97', name: 'Frame 97', frame: 'templates/template06/6_96.PNG' },
      { id: 'bg_6_98', name: 'Frame 98', frame: 'templates/template06/6_97.PNG' },
      { id: 'bg_6_99', name: 'Frame 99', frame: 'templates/template06/6_98.PNG' },
      { id: 'bg_6_100', name: 'Frame 100', frame: 'templates/template06/6_99.PNG' },
      { id: 'bg_6_101', name: 'Frame 101', frame: 'templates/template06/6_A.PNG' },
      { id: 'bg_6_102', name: 'Frame 102', frame: 'templates/template06/6_B.PNG' },
      { id: 'bg_6_103', name: 'Frame 103', frame: 'templates/template06/6_C.PNG' },
      { id: 'bg_6_104', name: 'Frame 104', frame: 'templates/template06/6_D.PNG' },
      { id: 'bg_6_105', name: 'Frame 105', frame: 'templates/template06/6_E.PNG' },
       { id: 'bg_6_106', name: 'Frame 106', frame: 'templates/template06/6_F.PNG' },
      { id: 'bg_6_107', name: 'Frame 107', frame: 'templates/template06/6_G.PNG' },
      { id: 'bg_6_108', name: 'Frame 108', frame: 'templates/template06/6_H.PNG' },
      { id: 'bg_6_109', name: 'Frame 109', frame: 'templates/template06/6_I.PNG' },
      { id: 'bg_6_110', name: 'Frame 110', frame: 'templates/template06/6_J.PNG' },
       {id: 'bg_6_111', name: 'Frame 111', frame: 'templates/template06/6_K.PNG' },
      { id: 'bg_6_112', name: 'Frame 112', frame: 'templates/template06/6_L.PNG' }
    ]
  };

  function getLayoutsByPhotoCount(count) {
    const layoutArray = [];
    Object.values(layouts).forEach(layout => {
      if (layout.photoCount === count) layoutArray.push(layout);
    });
    return layoutArray.length > 0 ? layoutArray : [layouts[`layout_${count}_base`]].filter(Boolean);
  }

  function getBackgroundsByLayout(layout) {
    if (!layout) return [];
    if (backgrounds[layout.id]) return backgrounds[layout.id];
    return backgrounds[layout.photoCount] || backgrounds[6] || [];
  }

  function getCanvasSizeFromLayout(layout) {
    if (!layout) return { width: 600, height: 800 };
    return { width: layout.canvasWidth || 600, height: layout.canvasHeight || 800 };
  }

  function getSlotsFromLayout(layout) {
    if (!layout) return [];
    return layout.slots || layout.layout || [];
  }

  /* ================= MODULE STATE ================= */
  let selectedLayout = null;        
  let selectedBackground = null;     
  let selectedBackgroundFrame = null; 
  let photos = [];                   
  let currentSlot = 0;               

  /* ================= GOOGLE DRIVE INTEGRATION ================= */
  const CLIENT_ID = '672335942574-7hudhsata7pc5pq6befhpk6ne9ci2kg9.apps.googleusercontent.com'; // Ganti dengan Client ID dari Google API Console
  const API_KEY = 'YAIzaSyAffLWB8LbfG9vAt7HgxXiVsvMjK6hlp14'; // Ganti dengan API Key
  const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"];
  const SCOPES = 'https://www.googleapis.com/auth/drive.file';

  let gapiInited = false;
  let gisInited = false;
  let tokenClient;
let driveEnabled = true;

  function gapiLoaded() {
    if (!driveEnabled) return;
    gapi.load('client', initializeGapiClient);
  }

  async function initializeGapiClient() {
    if (!driveEnabled) return;
    await gapi.client.init({
      apiKey: API_KEY,
      discoveryDocs: DISCOVERY_DOCS,
    });
    gapiInited = true;
    maybeEnableButtons();
  }

  function gisLoaded() {
    if (!driveEnabled) return;
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: '', // defined later
    });
    gisInited = true;
    maybeEnableButtons();
  }

  function maybeEnableButtons() {
    if (gapiInited && gisInited) {
      // Enable save to drive button if needed
    }
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  function setButtonLoading(btnId, loading = true) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    if (loading) {
      btn.dataset.originalText = btn.textContent;
      btn.textContent = '⏳ Loading...';
      btn.disabled = true;
    } else {
      btn.textContent = btn.dataset.originalText || '☁️ Simpan ke Drive';
      btn.disabled = false;
    }
  }

  function handleAuthClick() {
    setButtonLoading('saveToDriveBtn', true);
    showToast('Memulai autentikasi Google Drive...', 'info');

    if (!driveEnabled) {
      console.warn('Google Drive: Update CLIENT_ID/API_KEY in script.js for production');
      showToast('Drive perlu konfigurasi. Lihat GDRIVE_SETUP.md', 'error');
      setButtonLoading('saveToDriveBtn', false);
      return;
    }
    if (!tokenClient) {
      showToast('Google services belum siap. Refresh halaman.', 'error');
      setButtonLoading('saveToDriveBtn', false);
      return;
    }
    tokenClient.callback = async (resp) => {
      setButtonLoading('saveToDriveBtn', false);
      if (resp.error !== undefined) {
        console.error('Auth error:', resp);
        showToast('Autentikasi gagal: ' + (resp.error_description || resp.error), 'error');
        return;
      }
      try {
        await saveToDrive();
      } catch (e) {
        showToast('Gagal simpan: ' + e.message, 'error');
      }
    };

    if (gapi.client.getToken() === null) {
      tokenClient.requestAccessToken({prompt: 'consent'});
    } else {
      tokenClient.requestAccessToken({prompt: ''});
    }
  }

  async function saveToDrive() {
    const canvas = document.getElementById('canvas');
    if (!canvas) {
      showToast('Canvas hasil belum siap! Render dulu.', 'error');
      throw new Error('Canvas tidak ditemukan');
    }

    showToast('Mengunggah ke Google Drive...', 'info');

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const blob = dataURLToBlob(dataUrl);
      const fileName = `photobooth-${selectedLayout?.id || 'result'}-${Date.now()}.png`;

      const metadata = {
        name: fileName,
        mimeType: 'image/png',
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', blob);

      const token = gapi.client.getToken()?.access_token;
      if (!token) throw new Error('No access token available');

      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: new Headers({ 'Authorization': 'Bearer ' + token }),
        body: form,
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Drive upload failed:', response.status, errText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const file = await response.json();
      const viewUrl = `https://drive.google.com/file/d/${file.id}/view`;
      showToast(`✅ Tersimpan di Drive! ${viewUrl}`, 'success');
      console.log('Saved to Drive:', file);
    } catch (error) {
      console.error('Drive save error:', error);
      showToast('Gagal upload Drive: ' + error.message, 'error');
      throw error;
    }
  }

  function dataURLToBlob(dataURL) {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }               
  let retakingSlot = null;           
  
  // Cache Gambar (Membuat render & geser instan tanpa layar putih)
  let cachedImages = [];             
  let cachedFrameImage = null;       
  let photoPositions = [];           
  
  let lockedPhotoCount = null;       
  let videoStream = null;

  // Variabel untuk Dragging (Geser Foto)
  let isDragging = false;
  let dragSlotIdx = -1;
  let dragStartX = 0;
  let dragStartY = 0;
  let initialPos = { x: 50, y: 50 };

  const video = document.getElementById('video');
  const canvas = document.getElementById('canvas');
  const livePreviewCanvas = document.getElementById('livePreviewCanvas');

  /* ================= UTILITIES ================= */
  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById(pageId);
    if (el) el.classList.add('active');
  }

  function ensureVideoReady() {
    return new Promise(resolve => {
      if (video && video.videoWidth && video.videoHeight) return resolve();
      const onLoaded = () => {
        video.removeEventListener('loadedmetadata', onLoaded);
        resolve();
      };
      video.addEventListener('loadedmetadata', onLoaded);
    });
  }

  function drawImageCover(ctx, img, dx, dy, dw, dh, posX = 50, posY = 50, mode = 'cover') {
    if (mode === 'contain') {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const dstRatio = dw / dh;
      let drawW = dw, drawH = dh;
      if (imgRatio > dstRatio) {
        drawW = dw;
        drawH = Math.round(dw / imgRatio);
      } else {
        drawH = dh;
        drawW = Math.round(dh * imgRatio);
      }
      const offsetX = dx + Math.round((dw - drawW) * (posX / 100));
      const offsetY = dy + Math.round((dh - drawH) * (posY / 100));
      ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, offsetX, offsetY, drawW, drawH);
      return;
    }
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const dstRatio = dw / dh;
    let sx = 0, sy = 0, sw, sh;
    if (imgRatio > dstRatio) {
      sh = img.naturalHeight;
      sw = img.naturalHeight * dstRatio;
      const avail = img.naturalWidth - sw;
      sx = Math.round((posX / 100) * avail);
      sy = 0;
    } else {
      sw = img.naturalWidth;
      sh = img.naturalWidth / dstRatio;
      const avail = img.naturalHeight - sh;
      sx = 0;
      sy = Math.round((posY / 100) * avail);
    }
    ctx.drawImage(img, sx, sy, Math.round(sw), Math.round(sh), dx, dy, dw, dh);
  }

  function goStart() {
    stopCamera();
    showPage('start');
  }

  function goChooseCount() {
    showPage('chooseCount');
  }

  /* ================= TEMPLATE LIST ================= */
  function renderPhotoCountGrid() {
    const grid = document.getElementById('photoCountGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const photoCounts = [
      { count: 1, layoutId: 'layout_1_base', templateImage: 'templates/template01/1_1.PNG', desc: 'Single Center' },
      { count: 2, layoutId: 'layout_2_base', templateImage: 'templates/template02/2_2.PNG', desc: '2 Foto' },
      { count: 3, layoutId: 'layout_3_base', templateImage: 'templates/template03/ungu.png', desc: '3 Horizontal' },
      { count: 3, layoutId: 'layout_3_koran', templateImage: 'templates/template_koran/koran1.PNG', desc: 'Koran A4 (Special)' },
      { count: 3, layoutId: 'layout_4_base', templateImage: 'ganci.png', desc: 'Ganci' },
      { count: 4, layoutId: 'layout_4_vertical', templateImage: 'templates/template04/4_6.png', desc: '4 Foto' },
      { count: 6, layoutId: 'layout_6_base', templateImage: 'templates/template06/5.png', desc: '3x2 Layout' }
    ];

    const colors = [
      { start: '#f59e0b', end: '#d97706' }, 
      { start: '#06b6d4', end: '#0891b2' }, 
      { start: '#e11d48', end: '#be123c' }, 
      { start: '#10b981', end: '#059669' }, 
      { start: '#a855f7', end: '#7c3aed' }  
    ];

    photoCounts.forEach((item, index) => {
      const count = item.count;
      const color = colors[index % colors.length];
      const card = document.createElement('div');
      card.className = 'photo-count-card';
      
      const preview = document.createElement('div');
      preview.className = 'count-template-preview';
      
      const img = document.createElement('img');
      img.className = 'count-template-img';
      img.alt = `Template ${count} foto`;
      img.crossOrigin = 'anonymous';
      
      const templateImg = new Image();
      templateImg.onload = () => { img.src = item.templateImage; };
      templateImg.onerror = () => {
        preview.style.background = `linear-gradient(135deg, ${color.start}22, ${color.end}22)`;
        preview.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:white;font-weight:bold;">${count} Foto</div>`;
      };
      templateImg.src = item.templateImage;
      
      preview.appendChild(img);

      const number = document.createElement('div');
      number.className = 'count-number';
      number.textContent = count;
      number.style.background = `linear-gradient(135deg, ${color.start}, ${color.end})`;

      const label = document.createElement('div');
      label.className = 'count-label';
      label.textContent = 'FOTO';

      const desc = document.createElement('div');
      desc.className = 'count-desc';
      desc.textContent = item.desc;

      card.appendChild(preview);
      card.appendChild(number);
      card.appendChild(label);
      card.appendChild(desc);

      card.addEventListener('click', () => { selectCount(count, item.layoutId); });
      grid.appendChild(card);
    });
  }

  function renderBackgroundGrid() {
    const grid = document.getElementById('backgroundGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = getBackgroundsByLayout(selectedLayout);
    
    filtered.forEach((bg, index) => {
      const card = document.createElement('div');
      card.className = 'background-card';
      if (selectedBackground && selectedBackground.id === bg.id) card.classList.add('selected');

      const img = document.createElement('img');
      img.className = 'background-thumb';
      img.alt = bg.name;
      img.crossOrigin = 'anonymous';

      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="14" fill="#9ca3af">${bg.name}</text></svg>`
      );

      card.appendChild(img);
      card.addEventListener('click', () => selectBackground(bg));
      grid.appendChild(card);

      if (bg.frame) {
        const img2 = new Image();
        img2.onload = () => { img.src = bg.frame; };
        img2.src = bg.frame;
      }
    });
  }

  function selectBackground(bg) {
    selectedBackground = bg;
    selectedBackgroundFrame = bg.frame;
    
    document.querySelectorAll('.background-card').forEach(c => c.classList.remove('selected'));
    const cards = document.querySelectorAll('.background-card');
    const bgList = getBackgroundsByLayout(selectedLayout);
    const index = bgList.findIndex(b => b.id === bg.id);
    if (cards[index]) cards[index].classList.add('selected');

    // Pre-load frame untuk tarikan instan
    if (bg.frame) {
      cachedFrameImage = new Image();
      cachedFrameImage.onload = () => {
          renderBackgroundPreview();
          renderLivePreview(); // Update jika sedang ada di page preview
      };
      cachedFrameImage.src = bg.frame;
    } else {
      cachedFrameImage = null;
      renderBackgroundPreview();
      renderLivePreview();
    }
  }

  function autoSelectFirstBackground() {
    const bgList = getBackgroundsByLayout(selectedLayout);
    if (bgList.length > 0) { selectBackground(bgList[0]); }
  }

  function selectCount(n, layoutId) {
    lockedPhotoCount = n;
    photos = new Array(n).fill(null);
    cachedImages = new Array(n).fill(null);
    photoPositions = photos.map(() => ({ x: 50, y: 50 })); 
    currentSlot = 0;
    retakingSlot = null;

    selectedLayout = layouts[layoutId];
    if (!selectedLayout) { selectedLayout = getLayoutsByPhotoCount(n)[0]; }

    autoSelectFirstBackground();

    setTimeout(() => { goToCamera(); }, 300);
  }

  function goToCamera() {
    showPage('camera');
    startCamera();
    updateSlotIndicator();
    const cameraEl = document.getElementById('camera');
    if (cameraEl) cameraEl.classList.add('expanded');
  }

  /* ================= CAMERA ================= */
  async function startCamera() {
    try {
      stopCamera();
      videoStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 } }
      });
      video.srcObject = videoStream;
      await video.play();
      await ensureVideoReady();
    } catch (err) {
      try {
        videoStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        video.srcObject = videoStream;
        await video.play();
        await ensureVideoReady();
      } catch (fallbackErr) {
        alert('Tidak dapat mengakses kamera. Pastikan izin kamera sudah diberikan.');
      }
    }
  }

  function stopCamera() {
    if (videoStream) {
      videoStream.getTracks().forEach(t => t.stop());
      videoStream = null;
    }
    try { if (!video.paused) video.pause(); } catch (e) {}
    video.srcObject = null;
  }

  async function capture() {
    if (!lockedPhotoCount) return;
    await ensureVideoReady();

    const captureWidth = Math.max(video.videoWidth || 1280, 1920);
    const captureHeight = Math.max(video.videoHeight || 720, 1080);
    
    const captureCanvas = document.createElement('canvas');
    captureCanvas.width = captureWidth;
    captureCanvas.height = captureHeight;
    const ctx = captureCanvas.getContext('2d');

    ctx.translate(captureCanvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);

    const dataUrl = captureCanvas.toDataURL('image/jpeg', 1.0);
    const total = selectedLayout ? selectedLayout.photoCount : lockedPhotoCount;

    // PRE-LOAD IMAGE OBJECT UNTUK MENCEGAH FLICKER SAAT DRAG
    const imgObj = new Image();
    imgObj.src = dataUrl;

    if (retakingSlot !== null) {
      photos[retakingSlot] = dataUrl;
      cachedImages[retakingSlot] = imgObj;
      photoPositions[retakingSlot] = { x: 50, y: 50 }; 
      let next = retakingSlot + 1;
      while (next < total && photos[next]) next++;
      currentSlot = next;
      retakingSlot = null;
    } else {
      while (currentSlot < total && photos[currentSlot]) currentSlot++;
      if (currentSlot < total) {
        photos[currentSlot] = dataUrl;
        cachedImages[currentSlot] = imgObj;
        photoPositions[currentSlot] = { x: 50, y: 50 }; 
        currentSlot++;
      }
    }

    const allFilled = photos.slice(0, total).every(p => !!p);
    if (allFilled || currentSlot >= total) {
      stopCamera();
      showPreview();
    } else {
      updateSlotIndicator();
    }
  }

  function updateSlotIndicator() {
    const indicator = document.getElementById('slotIndicator');
    if (!indicator) return;
    const total = selectedLayout ? selectedLayout.photoCount : lockedPhotoCount;
    indicator.textContent = `Slot ${Math.min(currentSlot + 1, total)} dari ${total}`;
  }

  /* ================= PREVIEW PAGE ================= */
  function showPreview() {
    const cameraEl = document.getElementById('camera');
    if (cameraEl) cameraEl.classList.remove('expanded');

    showPage('preview');
    renderPhotoPreview();
    autoSelectFirstBackground();
    
    const infoText = document.querySelector('.preview-info p');
    if (infoText) infoText.innerHTML = '✨ <b>TIPS:</b> Sentuh & geser foto di atas untuk memposisikan wajah.';

    if (livePreviewCanvas) livePreviewCanvas.style.cursor = 'grab';

    // Beri jeda sangat kecil agar gambar preload siap digambar
    setTimeout(() => { renderLivePreview(); }, 50);
  }

  function renderPhotoPreview() {
    const container = document.getElementById('previewPhotos');
    if (!container) return;
    container.innerHTML = '';

    photos.forEach((photoData, index) => {
      const slotWrap = document.createElement('div');
      slotWrap.className = 'preview-slot';

      if (photoData) {
        const img = document.createElement('img');
        img.src = photoData;
        slotWrap.appendChild(img);
      } else {
        const empty = document.createElement('div');
        empty.className = 'empty-slot';
        empty.textContent = `${index + 1}`;
        slotWrap.appendChild(empty);
      }

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'slot-actions';

      const retakeBtn = document.createElement('button');
      retakeBtn.className = 'retake-btn';
      retakeBtn.textContent = '🔄';
      retakeBtn.addEventListener('click', () => retakeSlot(index));
      actionsDiv.appendChild(retakeBtn);

      const downloadBtn = document.createElement('button');
      downloadBtn.className = 'download-slot-btn';
      downloadBtn.textContent = '📥';
      downloadBtn.addEventListener('click', () => downloadIndividualPhoto(index));
      actionsDiv.appendChild(downloadBtn);

      slotWrap.appendChild(actionsDiv);
      container.appendChild(slotWrap);
    });
  }

  function retakeSlot(slotIndex) {
    photos[slotIndex] = null;
    cachedImages[slotIndex] = null;
    retakingSlot = slotIndex;
    currentSlot = slotIndex;
    updateSlotIndicator();
    showPage('camera');
    startCamera();
  }

  /* ================= DRAG & DROP FOTO (PANNING) ================= */
  
  function getCanvasMousePos(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function handleDragStart(e) {
    if (!selectedLayout) return;
    const pos = getCanvasMousePos(livePreviewCanvas, e);
    const slots = getSlotsFromLayout(selectedLayout);
    
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (pos.x >= slot.x && pos.x <= slot.x + slot.width &&
          pos.y >= slot.y && pos.y <= slot.y + slot.height) {
        
        if (!photos[i]) continue;
        
        isDragging = true;
        dragSlotIdx = i;
        dragStartX = pos.x;
        dragStartY = pos.y;
        initialPos = { ...photoPositions[i] };
        livePreviewCanvas.style.cursor = 'grabbing';
        break;
      }
    }
  }

  function handleDragMove(e) {
    if (!isDragging || dragSlotIdx === -1) return;
    e.preventDefault(); 

    const pos = getCanvasMousePos(livePreviewCanvas, e);
    const dx = pos.x - dragStartX;
    const dy = pos.y - dragStartY;
    const slot = getSlotsFromLayout(selectedLayout)[dragSlotIdx];
    
    const sensitivity = 1.2; 
    let newX = initialPos.x - ((dx / slot.width) * 100 * sensitivity);
    let newY = initialPos.y - ((dy / slot.height) * 100 * sensitivity);
    
    photoPositions[dragSlotIdx].x = Math.max(0, Math.min(100, newX));
    photoPositions[dragSlotIdx].y = Math.max(0, Math.min(100, newY));
    
    // Gambar ulang instan dari memori
    requestAnimationFrame(renderLivePreview);
  }

  function handleDragEnd() {
    isDragging = false;
    dragSlotIdx = -1;
    if (livePreviewCanvas) livePreviewCanvas.style.cursor = 'grab';
  }

  if (livePreviewCanvas) {
    livePreviewCanvas.addEventListener('mousedown', handleDragStart);
    livePreviewCanvas.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);
    livePreviewCanvas.addEventListener('touchstart', handleDragStart, {passive: false});
    livePreviewCanvas.addEventListener('touchmove', handleDragMove, {passive: false});
    window.addEventListener('touchend', handleDragEnd);
  }

  /* ================= LIVE PREVIEW (GAMBAR DARI CACHE SECARA SINKRON) ================= */
  function renderLivePreview() {
    if (!livePreviewCanvas || !selectedLayout) return;

    const ctx = livePreviewCanvas.getContext('2d');
    const canvasSize = getCanvasSizeFromLayout(selectedLayout);
    livePreviewCanvas.width = canvasSize.width;
    livePreviewCanvas.height = canvasSize.height;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, livePreviewCanvas.width, livePreviewCanvas.height);

    const slots = getSlotsFromLayout(selectedLayout);
    if (!slots || slots.length === 0) return;

    // GAMBAR FOTO INSTAN (TANPA PROMISE)
    slots.forEach((slot, idx) => {
      const img = cachedImages[idx];
      if (img && img.complete && img.naturalWidth > 0) {
        const pos = photoPositions[idx] || { x: 50, y: 50 };
        drawImageCover(ctx, img, slot.x, slot.y, slot.width, slot.height, pos.x, pos.y, slot.fit || 'cover');
      }
    });

    // GAMBAR FRAME BINGKAI JIKA SUDAH READY
    if (cachedFrameImage && cachedFrameImage.complete && cachedFrameImage.naturalWidth > 0) {
      ctx.drawImage(cachedFrameImage, 0, 0, canvasSize.width, canvasSize.height);
    }
  }

  function renderBackgroundPreview() {
    const canvas = document.getElementById('backgroundPreviewCanvas');
    if (!canvas || !selectedLayout) return;

    const ctx = canvas.getContext('2d');
    const canvasSize = getCanvasSizeFromLayout(selectedLayout);
    
    const maxPreviewWidth = 400;
    let displayWidth = canvasSize.width;
    let displayHeight = canvasSize.height;
    
    if (displayWidth > maxPreviewWidth) {
      const ratio = maxPreviewWidth / displayWidth;
      displayWidth = maxPreviewWidth;
      displayHeight = displayHeight * ratio;
    }
    
    canvas.width = displayWidth;
    canvas.height = displayHeight;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const slots = getSlotsFromLayout(selectedLayout);
    if (!slots || slots.length === 0) return;
    
    const widthRatio = displayWidth / canvasSize.width;
    const heightRatio = displayHeight / canvasSize.height;

    // GAMBAR FOTO INSTAN
    slots.forEach((slot, idx) => {
      const img = cachedImages[idx];
      if (img && img.complete && img.naturalWidth > 0) {
        const pos = photoPositions[idx] || { x: 50, y: 50 };
        const scaledX = slot.x * widthRatio;
        const scaledY = slot.y * heightRatio;
        const scaledWidth = slot.width * widthRatio;
        const scaledHeight = slot.height * heightRatio;
        drawImageCover(ctx, img, scaledX, scaledY, scaledWidth, scaledHeight, pos.x, pos.y, slot.fit || 'cover');
      }
    });

    // GAMBAR FRAME BINGKAI
    if (cachedFrameImage && cachedFrameImage.complete && cachedFrameImage.naturalWidth > 0) {
      ctx.drawImage(cachedFrameImage, 0, 0, displayWidth, displayHeight);
    }
  }

  /* ================= CHOOSE BACKGROUND PAGE ================= */
  function showChooseBackground() {
    showPage('chooseBackground');
    renderBackgroundGrid();
    setTimeout(() => { renderBackgroundPreview(); }, 50);
  }

  function goBackToPreview() {
    showPage('preview');
    renderLivePreview();
  }

  /* ================= FINAL RENDER ================= */
  async function renderFinal() {
    if (!selectedLayout) {
      alert('Layout tidak ditemukan.');
      return;
    }
    
    showPage('result');
    const canvasSize = getCanvasSizeFromLayout(selectedLayout);
    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const missing = photos.findIndex(p => !p);
    if (missing !== -1) {
      alert(`Foto pada slot ${missing + 1} masih kosong.`);
      return;
    }

    const slots = getSlotsFromLayout(selectedLayout);
    try {
      slots.forEach((slot, idx) => {
        const img = cachedImages[idx];
        if (img && img.complete && img.naturalWidth > 0) {
          const pos = photoPositions[idx] || { x: 50, y: 50 }; 
          drawImageCover(ctx, img, slot.x, slot.y, slot.width, slot.height, pos.x, pos.y, slot.fit || 'cover');
        }
      });

      if (cachedFrameImage && cachedFrameImage.complete && cachedFrameImage.naturalWidth > 0) {
        ctx.drawImage(cachedFrameImage, 0, 0, canvas.width, canvas.height);
      }

      const downloadLink = document.getElementById('download');
      if (downloadLink) {
        downloadLink.href = canvas.toDataURL('image/png');
        downloadLink.download = `photobooth-${selectedLayout.id || 'result'}-${Date.now()}.png`;
      }
    } catch (err) {
      alert('Gagal merender: ' + err.message);
    }
  }

  /* ================= PHOTO TIMER ================= */
  let timerOverlay = null;
  let timerTimeout = null;

  function showTimerOverlay(seconds, callback) {
    hideTimerOverlay();
    timerOverlay = document.createElement('div');
    timerOverlay.className = 'timer-overlay';
    timerOverlay.innerHTML = `
      <div class="timer-display">${seconds}</div>
      <div class="timer-label">Persiapan...</div>
    `;
    document.body.appendChild(timerOverlay);
    playBeep();

    let currentSec = seconds;
    timerTimeout = setInterval(() => {
      currentSec--;
      if (currentSec > 0) {
        timerOverlay.querySelector('.timer-display').textContent = currentSec;
        playBeep();
      } else {
        hideTimerOverlay();
        if (callback) callback();
      }
    }, 1000);
  }

  function hideTimerOverlay() {
    if (timerOverlay) {
      timerOverlay.remove();
      timerOverlay = null;
    }
    if (timerTimeout) {
      clearInterval(timerTimeout);
      timerTimeout = null;
    }
  }

  function playBeep() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {}
  }

  async function startPhotoTimer() {
    await ensureVideoReady();
    return new Promise((resolve) => {
      showTimerOverlay(3, () => { capture(); resolve(); });
    });
  }

  /* ================= DOWNLOAD & GIF ================= */
  function downloadIndividualPhoto(slotIndex) {
    const photoData = photos[slotIndex];
    if (!photoData) { alert('Foto belum tersedia!'); return; }
    const link = document.createElement('a');
    link.href = photoData;
    link.download = `photobooth-foto-${slotIndex + 1}-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function downloadAllIndividualPhotos() {
    const filledPhotos = photos.filter(p => !!p);
    if (filledPhotos.length === 0) { alert('Tidak ada foto untuk diunduh!'); return; }
    filledPhotos.forEach((photoData, index) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = photoData;
        link.download = `photobooth-foto-${index + 1}-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, index * 1000); // Tingkatkan delay ke 1 detik per foto
    });
    alert(`Mengunduh ${filledPhotos.length} foto individual...`);
  }

  async function downloadAll() {
    // Unduh foto individual
    downloadAllIndividualPhotos();
    
    // Tunggu berdasarkan jumlah foto sebelum unduh hasil akhir
    const filledPhotos = photos.filter(p => !!p);
    const delay = filledPhotos.length * 1000 + 500; // 1 detik per foto + buffer
    setTimeout(() => {
      const canvas = document.getElementById('canvas');
      if (canvas) {
        // Periksa apakah canvas kosong
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const isEmpty = imageData.data.every(pixel => pixel === 0 || pixel === 255); // Semua putih atau hitam
        if (isEmpty) {
          alert('Canvas kosong! Pastikan semua foto telah diambil dan background dipilih.');
          return;
        }
        
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `photobooth-hasil-akhir-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }, delay);
  }

  async function createGifFromPhotos() {
    const filledPhotos = photos.filter(p => !!p);
    const totalSlots = lockedPhotoCount || photos.length;
    if (filledPhotos.length < totalSlots) {
      alert(`Ambil semua foto terlebih dahulu! (${filledPhotos.length}/${totalSlots})`);
      return;
    }

    try {
      const gifStatus = document.getElementById('gifStatus');
      const gifStatusText = document.getElementById('gifStatusText');
      if (gifStatus) gifStatus.style.display = 'flex';
      if (gifStatusText) gifStatusText.textContent = 'Membuat GIF...';

      const gifCanvas = document.createElement('canvas');
      gifCanvas.width = 540; 
      gifCanvas.height = 720; 
      const ctx = gifCanvas.getContext('2d');

      const stream = gifCanvas.captureStream(15); 
      const chunks = [];
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `photobooth-gif-${Date.now()}.webm`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        if (gifStatus) gifStatus.style.display = 'none';
        alert('GIF bergerak berhasil dibuat dari foto-foto Anda! (.webm)');
      };

      recorder.start();

      const frameRate = 15;
      const secondsPerPhoto = 1;
      const framesPerPhoto = frameRate * secondsPerPhoto;
      
      for (let i = 0; i < cachedImages.length; i++) {
        const img = cachedImages[i];
        if(!img) continue;

        for (let f = 0; f < framesPerPhoto; f++) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, gifCanvas.width, gifCanvas.height);
          drawImageCover(ctx, img, 0, 0, gifCanvas.width, gifCanvas.height, 50, 50, 'cover');
          ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.font = 'bold 24px Arial';
          ctx.textAlign = 'center';
          ctx.fillText(`${i + 1}/${cachedImages.length}`, gifCanvas.width / 2, 40);
          await new Promise(resolve => setTimeout(resolve, 1000 / frameRate));
        }
      }

      setTimeout(() => { recorder.stop(); }, 500);
    } catch (err) {
      alert('Gagal membuat GIF: ' + err.message);
      const gifStatus = document.getElementById('gifStatus');
      if (gifStatus) gifStatus.style.display = 'none';
    }
  }

  async function saveToLocalFolder() {
    const filledPhotos = photos.filter(p => !!p);
    if (filledPhotos.length === 0) { alert('Tidak ada foto untuk disimpan!'); return; }

    try {
      // Request directory handle
      const dirHandle = await window.showDirectoryPicker();
      
      // Save individual photos
      for (let i = 0; i < filledPhotos.length; i++) {
        const photoData = filledPhotos[i];
        const fileName = `photobooth-foto-${i + 1}.jpg`;
        const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        // Convert dataUrl to blob
        const response = await fetch(photoData);
        const blob = await response.blob();
        await writable.write(blob);
        await writable.close();
      }
      
      // Save final result
      const canvas = document.getElementById('canvas');
      if (canvas) {
        const finalDataUrl = canvas.toDataURL('image/png');
        const response = await fetch(finalDataUrl);
        const blob = await response.blob();
        const fileName = `photobooth-hasil-akhir.png`;
        const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(blob);
        await writable.close();
      }
      
      alert(`Berhasil menyimpan ${filledPhotos.length} foto individual dan hasil akhir ke folder yang dipilih!`);
    } catch (err) {
      alert('Gagal menyimpan ke folder: ' + err.message);
    }
  }

  function resetPreview() {
    photos = new Array(lockedPhotoCount).fill(null);
    cachedImages = new Array(lockedPhotoCount).fill(null);
    photoPositions = photos.map(() => ({ x: 50, y: 50 }));
    currentSlot = 0;
    retakingSlot = null;
    goToCamera();
  }

  /* ================= RESET ================= */
  function resetAll() {
    photos = [];
    cachedImages = [];
    selectedLayout = null;
    selectedBackground = null;
    selectedBackgroundFrame = null;
    cachedFrameImage = null;
    lockedPhotoCount = null;
    currentSlot = 0;
    retakingSlot = null;
    photoPositions = [];
    stopCamera();
    goStart();
  }

  /* ================= SHORTCUTS & INIT ================= */
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      const cameraPage = document.querySelector('#camera');
      if (cameraPage && cameraPage.classList.contains('active')) {
        e.preventDefault();
        capture();
      }
    }
    if (e.code === 'Escape') {
      const cameraPage = document.querySelector('#camera');
      if (cameraPage && cameraPage.classList.contains('active')) {
        stopCamera();
        cameraPage.classList.remove('expanded');
      }
    }
  });

  window.addEventListener('beforeunload', stopCamera);

  document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.addEventListener('click', goChooseCount);

    renderPhotoCountGrid();

    const captureBtn = document.getElementById('captureBtn');
    if (captureBtn) captureBtn.addEventListener('click', startPhotoTimer);

    const doneBtn = document.getElementById('doneBtn');
    if (doneBtn) doneBtn.addEventListener('click', showChooseBackground);

    const backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.addEventListener('click', goBackToPreview);

    const finishBtn = document.getElementById('finishBtn');
    if (finishBtn) finishBtn.addEventListener('click', renderFinal);

    const downloadAllBtn = document.getElementById('downloadAllBtn');
    if (downloadAllBtn) downloadAllBtn.addEventListener('click', downloadAll);

    const saveToFolderBtn = document.getElementById('saveToFolderBtn');
    if (saveToFolderBtn) saveToFolderBtn.addEventListener('click', saveToLocalFolder);

    const saveToDriveBtn = document.getElementById('saveToDriveBtn');
    if (saveToDriveBtn) saveToDriveBtn.addEventListener('click', handleAuthClick);

    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    const downloadAllIndividualBtn = document.getElementById('downloadAllIndividualBtn');
    if (downloadAllIndividualBtn) downloadAllIndividualBtn.addEventListener('click', downloadAllIndividualPhotos);

    const resetPreviewBtn = document.getElementById('resetPreviewBtn');
    if (resetPreviewBtn) resetPreviewBtn.addEventListener('click', resetPreview);

    document.addEventListener('fullscreenchange', () => {
      const cameraEl = document.getElementById('camera');
      if (cameraEl && !document.fullscreenElement && cameraEl.classList.contains('fullscreen')) {
        cameraEl.classList.remove('fullscreen');
      }
    });

    // Initialize Google API
    window.addEventListener('load', function() {
      if (typeof gapi !== 'undefined') {
        gapi.load('client', initializeGapiClient);
      }
      if (typeof google !== 'undefined' && google.accounts) {
        gisLoaded();
      }
    });

    goStart();
  });

})();