import React, { useState, useMemo } from "react";
import { ComposedChart, Line, Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Area } from "recharts";

const DATA = {"kpi":{"window":"21 Apr \u2013 17 Jul 2026","workDays":76,"skus":49,"totalTons":1647.2,"avgDaily":21.7,"bestModel":"Schedule-aware","bestMAE":0.234},"daily":[{"d":"21 Apr","date":"2026-04-21","actual":14.34,"target":15.29,"pred":null},{"d":"22 Apr","date":"2026-04-22","actual":13.16,"target":20.84,"pred":null},{"d":"23 Apr","date":"2026-04-23","actual":17.91,"target":22.29,"pred":null},{"d":"24 Apr","date":"2026-04-24","actual":20.93,"target":23.7,"pred":null},{"d":"25 Apr","date":"2026-04-25","actual":27.51,"target":0.8,"pred":null},{"d":"27 Apr","date":"2026-04-27","actual":20.82,"target":27.54,"pred":null},{"d":"28 Apr","date":"2026-04-28","actual":13.72,"target":28.64,"pred":null},{"d":"29 Apr","date":"2026-04-29","actual":20.62,"target":20.5,"pred":null},{"d":"30 Apr","date":"2026-04-30","actual":13.89,"target":21.9,"pred":null},{"d":"01 May","date":"2026-05-01","actual":16.94,"target":21.54,"pred":null},{"d":"02 May","date":"2026-05-02","actual":22.38,"target":23.65,"pred":null},{"d":"04 May","date":"2026-05-04","actual":14.79,"target":24.64,"pred":null},{"d":"05 May","date":"2026-05-05","actual":22.96,"target":23.93,"pred":null},{"d":"06 May","date":"2026-05-06","actual":22.86,"target":24.98,"pred":null},{"d":"07 May","date":"2026-05-07","actual":22.27,"target":26.29,"pred":null},{"d":"08 May","date":"2026-05-08","actual":17.66,"target":19.55,"pred":null},{"d":"09 May","date":"2026-05-09","actual":19.76,"target":25.25,"pred":null},{"d":"11 May","date":"2026-05-11","actual":20.67,"target":26.59,"pred":null},{"d":"12 May","date":"2026-05-12","actual":21.97,"target":23.94,"pred":null},{"d":"13 May","date":"2026-05-13","actual":24.5,"target":25.89,"pred":null},{"d":"14 May","date":"2026-05-14","actual":22.39,"target":26.49,"pred":null},{"d":"15 May","date":"2026-05-15","actual":16.21,"target":19.49,"pred":null},{"d":"16 May","date":"2026-05-16","actual":20.13,"target":26.29,"pred":null},{"d":"18 May","date":"2026-05-18","actual":24.57,"target":27.7,"pred":null},{"d":"19 May","date":"2026-05-19","actual":14.14,"target":20.14,"pred":null},{"d":"20 May","date":"2026-05-20","actual":24.12,"target":26.29,"pred":null},{"d":"21 May","date":"2026-05-21","actual":18.68,"target":29.09,"pred":null},{"d":"22 May","date":"2026-05-22","actual":25.82,"target":29.39,"pred":null},{"d":"23 May","date":"2026-05-23","actual":28.38,"target":29.04,"pred":null},{"d":"25 May","date":"2026-05-25","actual":24.43,"target":25.88,"pred":null},{"d":"26 May","date":"2026-05-26","actual":23.58,"target":26.65,"pred":null},{"d":"27 May","date":"2026-05-27","actual":18.89,"target":25.93,"pred":null},{"d":"28 May","date":"2026-05-28","actual":23.12,"target":27.15,"pred":null},{"d":"29 May","date":"2026-05-29","actual":21.23,"target":25.6,"pred":null},{"d":"30 May","date":"2026-05-30","actual":28.82,"target":28.6,"pred":null},{"d":"01 Jun","date":"2026-06-01","actual":25.03,"target":27.83,"pred":null},{"d":"02 Jun","date":"2026-06-02","actual":18.94,"target":27.28,"pred":null},{"d":"03 Jun","date":"2026-06-03","actual":26.15,"target":28.33,"pred":null},{"d":"04 Jun","date":"2026-06-04","actual":27.86,"target":29.33,"pred":null},{"d":"05 Jun","date":"2026-06-05","actual":25.79,"target":26.82,"pred":null},{"d":"06 Jun","date":"2026-06-06","actual":22.58,"target":28.37,"pred":null},{"d":"08 Jun","date":"2026-06-08","actual":30.21,"target":29.48,"pred":null},{"d":"09 Jun","date":"2026-06-09","actual":22.9,"target":23.68,"pred":null},{"d":"10 Jun","date":"2026-06-10","actual":28.38,"target":28.38,"pred":null},{"d":"11 Jun","date":"2026-06-11","actual":21.47,"target":26.25,"pred":null},{"d":"12 Jun","date":"2026-06-12","actual":28.41,"target":29.45,"pred":null},{"d":"13 Jun","date":"2026-06-13","actual":22.31,"target":27.15,"pred":null},{"d":"15 Jun","date":"2026-06-15","actual":23.37,"target":26.9,"pred":null},{"d":"16 Jun","date":"2026-06-16","actual":24.33,"target":26.35,"pred":null},{"d":"17 Jun","date":"2026-06-17","actual":24.32,"target":26.35,"pred":null},{"d":"18 Jun","date":"2026-06-18","actual":22.89,"target":26.25,"pred":null},{"d":"19 Jun","date":"2026-06-19","actual":20.92,"target":25.35,"pred":null},{"d":"20 Jun","date":"2026-06-20","actual":14.82,"target":19.2,"pred":null},{"d":"22 Jun","date":"2026-06-22","actual":26.83,"target":25.3,"pred":null},{"d":"23 Jun","date":"2026-06-23","actual":19.18,"target":26.44,"pred":null},{"d":"24 Jun","date":"2026-06-24","actual":25.01,"target":25.55,"pred":null},{"d":"25 Jun","date":"2026-06-25","actual":26.03,"target":29.55,"pred":null},{"d":"26 Jun","date":"2026-06-26","actual":26.39,"target":29.2,"pred":null},{"d":"27 Jun","date":"2026-06-27","actual":23.18,"target":30.1,"pred":null},{"d":"29 Jun","date":"2026-06-29","actual":26.72,"target":28.85,"pred":null},{"d":"30 Jun","date":"2026-06-30","actual":19.33,"target":31.2,"pred":null},{"d":"01 Jul","date":"2026-07-01","actual":19.97,"target":29.5,"pred":null},{"d":"02 Jul","date":"2026-07-02","actual":22.47,"target":28.85,"pred":null},{"d":"03 Jul","date":"2026-07-03","actual":28.32,"target":31.45,"pred":null},{"d":"04 Jul","date":"2026-07-04","actual":22.88,"target":27.1,"pred":22.39},{"d":"06 Jul","date":"2026-07-06","actual":18.4,"target":26.95,"pred":21.33},{"d":"07 Jul","date":"2026-07-07","actual":12.66,"target":26.5,"pred":22.58},{"d":"08 Jul","date":"2026-07-08","actual":15.36,"target":24.8,"pred":19.43},{"d":"09 Jul","date":"2026-07-09","actual":17.34,"target":24.6,"pred":17.32},{"d":"10 Jul","date":"2026-07-10","actual":25.26,"target":25.8,"pred":19.39},{"d":"11 Jul","date":"2026-07-11","actual":17.66,"target":26.7,"pred":19.51},{"d":"13 Jul","date":"2026-07-13","actual":19.44,"target":25.08,"pred":24.54},{"d":"14 Jul","date":"2026-07-14","actual":15.35,"target":29.7,"pred":18.84},{"d":"15 Jul","date":"2026-07-15","actual":23.57,"target":30.95,"pred":23.62},{"d":"16 Jul","date":"2026-07-16","actual":17.14,"target":29.15,"pred":20.44},{"d":"17 Jul","date":"2026-07-17","actual":23.91,"target":31.0,"pred":24.09}],"issues":[{"label":"MANPOWER_SHORT","n":266,"lost":124.8},{"label":"OTHER","n":96,"lost":68.0},{"label":"PLAN_CHANGE","n":91,"lost":55.7},{"label":"MACHINE_BREAKDOWN","n":55,"lost":34.5},{"label":"RM_SHORTAGE","n":59,"lost":28.3},{"label":"POWER_FAILURE","n":22,"lost":11.2},{"label":"GAS_SUPPLY","n":12,"lost":6.5},{"label":"MAINTENANCE","n":1,"lost":4.0},{"label":"PACKING_ISSUE","n":7,"lost":3.8}],"models":[{"name":"Seasonal Naive","mae":0.432},{"name":"AutoETS","mae":0.383},{"name":"AutoARIMA","mae":0.386},{"name":"LightGBM","mae":0.424},{"name":"Target (plan)","mae":0.267},{"name":"Sched-LightGBM","mae":0.262},{"name":"Schedule-aware","mae":0.234}],"skus":[{"name":"Roasted Channa","total":345.3,"days":67,"avg":5.15,"max":10.5,"test":[{"d":"04 Jul","actual":5.7,"pred":5.09},{"d":"06 Jul","actual":2.12,"pred":5.09},{"d":"07 Jul","actual":0.0,"pred":5.09},{"d":"08 Jul","actual":3.5,"pred":5.09},{"d":"09 Jul","actual":5.5,"pred":5.09},{"d":"10 Jul","actual":7.8,"pred":5.09},{"d":"11 Jul","actual":4.2,"pred":5.09},{"d":"13 Jul","actual":8.2,"pred":5.09},{"d":"14 Jul","actual":3.5,"pred":5.09},{"d":"15 Jul","actual":8.0,"pred":5.09},{"d":"16 Jul","actual":7.0,"pred":5.09},{"d":"17 Jul","actual":5.0,"pred":5.09}],"worst":[{"d":"14 Jul","plan":10.0,"got":3.5,"why":"PLAN_CHANGE"},{"d":"30 Jun","plan":8.0,"got":0.0,"why":"OTHER"},{"d":"17 Jul","plan":8.0,"got":5.0,"why":"MACHINE_BREAKDOWN"}]},{"name":"Kerla Garlic Mixture","total":106.2,"days":65,"avg":1.63,"max":3.61,"test":[{"d":"04 Jul","actual":1.25,"pred":1.7},{"d":"06 Jul","actual":1.75,"pred":1.7},{"d":"07 Jul","actual":0.75,"pred":1.7},{"d":"08 Jul","actual":1.0,"pred":1.7},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":2.0,"pred":1.7},{"d":"11 Jul","actual":3.25,"pred":1.7},{"d":"13 Jul","actual":0.75,"pred":1.7},{"d":"14 Jul","actual":0.75,"pred":1.7},{"d":"15 Jul","actual":0.5,"pred":1.7},{"d":"16 Jul","actual":1.25,"pred":1.7},{"d":"17 Jul","actual":1.25,"pred":1.7}],"worst":[{"d":"07 Jul","plan":4.0,"got":0.8,"why":"\u2014"},{"d":"16 May","plan":3.0,"got":1.8,"why":"\u2014"},{"d":"29 May","plan":3.0,"got":1.3,"why":"\u2014"}]},{"name":"Lite Multigrain Mixture","total":104.3,"days":60,"avg":1.74,"max":3.72,"test":[{"d":"04 Jul","actual":1.28,"pred":1.8},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":1.92,"pred":1.8},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":1.0,"pred":1.8},{"d":"14 Jul","actual":1.0,"pred":1.8},{"d":"15 Jul","actual":1.5,"pred":1.8},{"d":"16 Jul","actual":1.12,"pred":1.8},{"d":"17 Jul","actual":1.0,"pred":1.8}],"worst":[{"d":"07 Jul","plan":3.2,"got":1.9,"why":"\u2014"},{"d":"15 Jul","plan":3.0,"got":1.5,"why":"\u2014"},{"d":"16 Jul","plan":3.0,"got":1.1,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Sattu","total":89.5,"days":59,"avg":1.52,"max":2.8,"test":[{"d":"04 Jul","actual":0.0,"pred":1.5},{"d":"06 Jul","actual":1.2,"pred":1.5},{"d":"07 Jul","actual":1.8,"pred":1.5},{"d":"08 Jul","actual":2.2,"pred":1.5},{"d":"09 Jul","actual":1.8,"pred":1.5},{"d":"10 Jul","actual":2.2,"pred":1.5},{"d":"11 Jul","actual":1.4,"pred":1.5},{"d":"13 Jul","actual":0.21,"pred":0.0},{"d":"14 Jul","actual":2.12,"pred":0.0},{"d":"15 Jul","actual":1.7,"pred":1.5},{"d":"16 Jul","actual":0.0,"pred":1.5},{"d":"17 Jul","actual":1.5,"pred":1.5}],"worst":[{"d":"23 Apr","plan":2.0,"got":1.1,"why":"\u2014"},{"d":"28 Apr","plan":2.0,"got":1.2,"why":"\u2014"},{"d":"30 Apr","plan":2.0,"got":1.2,"why":"\u2014"}]},{"name":"Masala Peanut 160 G","total":64.9,"days":46,"avg":1.41,"max":3.02,"test":[{"d":"04 Jul","actual":1.0,"pred":1.43},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":1.43},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":1.43},{"d":"10 Jul","actual":1.5,"pred":1.43},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":1.0,"pred":1.43},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":1.5,"pred":1.43}],"worst":[{"d":"25 Jun","plan":2.0,"got":1.0,"why":"PLAN_CHANGE"},{"d":"27 Apr","plan":1.5,"got":1.0,"why":"\u2014"},{"d":"28 May","plan":1.5,"got":0.0,"why":"PLAN_CHANGE"}]},{"name":"Butter Murruku","total":60.7,"days":63,"avg":0.96,"max":2.34,"test":[{"d":"04 Jul","actual":0.31,"pred":1.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.36,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.5,"pred":1.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":1.04,"pred":1.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.54,"pred":1.0}],"worst":[{"d":"16 May","plan":1.5,"got":1.0,"why":"\u2014"},{"d":"22 Apr","plan":1.0,"got":0.5,"why":"\u2014"},{"d":"27 Apr","plan":1.0,"got":0.2,"why":"RM_SHORTAGE"}]},{"name":"Salted Peanut 160 G","total":59.2,"days":45,"avg":1.32,"max":2.5,"test":[{"d":"04 Jul","actual":2.0,"pred":1.29},{"d":"06 Jul","actual":0.0,"pred":1.29},{"d":"07 Jul","actual":0.0,"pred":1.29},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":1.29},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":1.5,"pred":1.29}],"worst":[{"d":"28 May","plan":2.0,"got":0.5,"why":"PLAN_CHANGE"},{"d":"09 Jul","plan":1.5,"got":0.0,"why":"\u2014"},{"d":"22 Apr","plan":1.0,"got":0.0,"why":"GAS_SUPPLY"}]},{"name":"Let's Try Sabudana Mixture","total":53.7,"days":33,"avg":1.63,"max":6.0,"test":[{"d":"04 Jul","actual":1.2,"pred":0.0},{"d":"06 Jul","actual":2.1,"pred":1.51},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":1.51},{"d":"09 Jul","actual":1.5,"pred":1.51},{"d":"10 Jul","actual":4.2,"pred":1.51},{"d":"11 Jul","actual":0.75,"pred":1.51},{"d":"13 Jul","actual":1.8,"pred":1.51},{"d":"14 Jul","actual":1.5,"pred":1.51},{"d":"15 Jul","actual":1.5,"pred":1.51},{"d":"16 Jul","actual":0.0,"pred":1.51},{"d":"17 Jul","actual":3.0,"pred":1.51}],"worst":[{"d":"09 Jul","plan":6.0,"got":1.5,"why":"RM_SHORTAGE"},{"d":"27 Jun","plan":4.0,"got":0.0,"why":"PLAN_CHANGE"},{"d":"08 Jul","plan":3.0,"got":0.0,"why":"RM_SHORTAGE"}]},{"name":"Navratan Mixture 28","total":47.8,"days":60,"avg":0.8,"max":1.6,"test":[{"d":"04 Jul","actual":0.5,"pred":0.83},{"d":"06 Jul","actual":0.75,"pred":0.83},{"d":"07 Jul","actual":0.75,"pred":0.83},{"d":"08 Jul","actual":0.0,"pred":0.83},{"d":"09 Jul","actual":0.5,"pred":0.83},{"d":"10 Jul","actual":0.5,"pred":0.83},{"d":"11 Jul","actual":0.5,"pred":0.83},{"d":"13 Jul","actual":0.5,"pred":0.83},{"d":"14 Jul","actual":0.75,"pred":0.83},{"d":"15 Jul","actual":0.5,"pred":0.83},{"d":"16 Jul","actual":0.75,"pred":0.83},{"d":"17 Jul","actual":0.0,"pred":0.83}],"worst":[{"d":"23 Apr","plan":0.9,"got":0.5,"why":"\u2014"},{"d":"24 Apr","plan":0.9,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"28 Apr","plan":0.9,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Aloo Bhujia 28","total":47.2,"days":70,"avg":0.67,"max":1.63,"test":[{"d":"04 Jul","actual":0.61,"pred":0.7},{"d":"06 Jul","actual":0.56,"pred":0.7},{"d":"07 Jul","actual":0.2,"pred":0.7},{"d":"08 Jul","actual":0.61,"pred":0.7},{"d":"09 Jul","actual":0.61,"pred":0.7},{"d":"10 Jul","actual":0.41,"pred":0.7},{"d":"11 Jul","actual":0.0,"pred":0.7},{"d":"13 Jul","actual":0.41,"pred":0.7},{"d":"14 Jul","actual":0.61,"pred":0.7},{"d":"15 Jul","actual":0.66,"pred":0.7},{"d":"16 Jul","actual":0.61,"pred":0.7},{"d":"17 Jul","actual":0.0,"pred":0.7}],"worst":[{"d":"16 May","plan":0.8,"got":0.5,"why":"\u2014"},{"d":"16 Jun","plan":0.8,"got":0.3,"why":"\u2014"},{"d":"23 Apr","plan":0.6,"got":0.4,"why":"\u2014"}]},{"name":"Garlic Bhujia 28","total":46.7,"days":63,"avg":0.74,"max":1.77,"test":[{"d":"04 Jul","actual":1.17,"pred":0.76},{"d":"06 Jul","actual":0.72,"pred":0.76},{"d":"07 Jul","actual":0.43,"pred":0.76},{"d":"08 Jul","actual":0.77,"pred":0.76},{"d":"09 Jul","actual":0.66,"pred":0.76},{"d":"10 Jul","actual":0.41,"pred":0.76},{"d":"11 Jul","actual":0.0,"pred":0.76},{"d":"13 Jul","actual":0.2,"pred":0.76},{"d":"14 Jul","actual":0.0,"pred":0.76},{"d":"15 Jul","actual":0.61,"pred":0.76},{"d":"16 Jul","actual":0.0,"pred":0.76},{"d":"17 Jul","actual":0.82,"pred":0.76}],"worst":[{"d":"16 Jun","plan":0.8,"got":0.3,"why":"\u2014"},{"d":"18 Jun","plan":0.8,"got":0.5,"why":"\u2014"},{"d":"19 May","plan":0.7,"got":0.4,"why":"\u2014"}]},{"name":"Peanut Party Mix 28","total":43.4,"days":64,"avg":0.68,"max":1.35,"test":[{"d":"04 Jul","actual":0.45,"pred":0.73},{"d":"06 Jul","actual":0.45,"pred":0.73},{"d":"07 Jul","actual":0.45,"pred":0.73},{"d":"08 Jul","actual":0.45,"pred":0.73},{"d":"09 Jul","actual":0.45,"pred":0.73},{"d":"10 Jul","actual":0.4,"pred":0.73},{"d":"11 Jul","actual":0.45,"pred":0.73},{"d":"13 Jul","actual":0.45,"pred":0.73},{"d":"14 Jul","actual":0.45,"pred":0.73},{"d":"15 Jul","actual":0.45,"pred":0.73},{"d":"16 Jul","actual":0.45,"pred":0.73},{"d":"17 Jul","actual":0.45,"pred":0.73}],"worst":[{"d":"28 Apr","plan":0.9,"got":0.5,"why":"\u2014"},{"d":"09 May","plan":0.9,"got":0.5,"why":"\u2014"},{"d":"13 Jun","plan":0.9,"got":0.5,"why":"\u2014"}]},{"name":"Onion Bhujia 28","total":42.3,"days":64,"avg":0.66,"max":1.81,"test":[{"d":"04 Jul","actual":0.71,"pred":0.69},{"d":"06 Jul","actual":0.3,"pred":0.69},{"d":"07 Jul","actual":0.31,"pred":0.69},{"d":"08 Jul","actual":0.61,"pred":0.69},{"d":"09 Jul","actual":0.61,"pred":0.69},{"d":"10 Jul","actual":0.41,"pred":0.69},{"d":"11 Jul","actual":0.51,"pred":0.69},{"d":"13 Jul","actual":0.0,"pred":0.69},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.31,"pred":0.69},{"d":"16 Jul","actual":0.0,"pred":0.69},{"d":"17 Jul","actual":0.31,"pred":0.69}],"worst":[{"d":"16 May","plan":0.8,"got":0.3,"why":"\u2014"},{"d":"28 May","plan":0.8,"got":0.5,"why":"\u2014"},{"d":"18 Jun","plan":0.8,"got":0.3,"why":"\u2014"}]},{"name":"Crunchy Party Mix 28","total":40.4,"days":65,"avg":0.62,"max":1.2,"test":[{"d":"04 Jul","actual":0.85,"pred":0.67},{"d":"06 Jul","actual":0.4,"pred":0.67},{"d":"07 Jul","actual":0.4,"pred":0.67},{"d":"08 Jul","actual":0.4,"pred":0.67},{"d":"09 Jul","actual":0.4,"pred":0.67},{"d":"10 Jul","actual":0.4,"pred":0.67},{"d":"11 Jul","actual":0.4,"pred":0.67},{"d":"13 Jul","actual":0.4,"pred":0.67},{"d":"14 Jul","actual":0.34,"pred":0.67},{"d":"15 Jul","actual":0.4,"pred":0.67},{"d":"16 Jul","actual":0.4,"pred":0.67},{"d":"17 Jul","actual":0.4,"pred":0.67}],"worst":[{"d":"27 Apr","plan":0.9,"got":0.4,"why":"\u2014"},{"d":"28 Apr","plan":0.9,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"09 Jun","plan":0.9,"got":0.0,"why":"\u2014"}]},{"name":"Aloo waffers","total":35.7,"days":61,"avg":0.59,"max":1.91,"test":[{"d":"04 Jul","actual":1.88,"pred":0.52},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.35,"pred":0.52},{"d":"08 Jul","actual":0.99,"pred":0.52},{"d":"09 Jul","actual":1.54,"pred":0.52},{"d":"10 Jul","actual":0.92,"pred":0.52},{"d":"11 Jul","actual":0.0,"pred":0.52},{"d":"13 Jul","actual":0.0,"pred":0.52},{"d":"14 Jul","actual":0.3,"pred":0.52},{"d":"15 Jul","actual":0.27,"pred":0.52},{"d":"16 Jul","actual":1.06,"pred":0.52},{"d":"17 Jul","actual":1.53,"pred":0.52}],"worst":[{"d":"01 Jul","plan":1.5,"got":0.7,"why":"MANPOWER_SHORT"},{"d":"25 Jun","plan":1.4,"got":0.7,"why":"OTHER"},{"d":"10 Jun","plan":1.3,"got":0.8,"why":"MACHINE_BREAKDOWN"}]},{"name":"Lite Chips","total":32.1,"days":56,"avg":0.57,"max":1.86,"test":[{"d":"04 Jul","actual":0.54,"pred":0.52},{"d":"06 Jul","actual":1.14,"pred":0.52},{"d":"07 Jul","actual":0.27,"pred":0.52},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.52},{"d":"10 Jul","actual":1.64,"pred":0.52},{"d":"11 Jul","actual":1.37,"pred":0.52},{"d":"13 Jul","actual":0.31,"pred":0.52},{"d":"14 Jul","actual":0.27,"pred":0.52},{"d":"15 Jul","actual":0.93,"pred":0.52},{"d":"16 Jul","actual":0.54,"pred":0.52},{"d":"17 Jul","actual":1.38,"pred":0.52}],"worst":[{"d":"03 Jul","plan":2.2,"got":1.4,"why":"\u2014"},{"d":"09 Jul","plan":2.0,"got":0.0,"why":"\u2014"},{"d":"01 Jul","plan":1.8,"got":0.3,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Cheese Balls","total":31.2,"days":48,"avg":0.65,"max":2.05,"test":[{"d":"04 Jul","actual":0.0,"pred":0.63},{"d":"06 Jul","actual":1.23,"pred":0.63},{"d":"07 Jul","actual":0.0,"pred":0.63},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.63},{"d":"11 Jul","actual":0.0,"pred":0.63},{"d":"13 Jul","actual":0.75,"pred":0.63},{"d":"14 Jul","actual":0.74,"pred":0.63},{"d":"15 Jul","actual":0.3,"pred":0.63},{"d":"16 Jul","actual":1.2,"pred":0.63},{"d":"17 Jul","actual":0.5,"pred":0.63}],"worst":[{"d":"03 Jul","plan":1.2,"got":0.7,"why":"\u2014"},{"d":"20 May","plan":1.2,"got":0.6,"why":"\u2014"},{"d":"28 May","plan":1.2,"got":0.8,"why":"\u2014"}]},{"name":"Let's Try Plain Boondi 120g","total":29.5,"days":58,"avg":0.51,"max":1.36,"test":[{"d":"04 Jul","actual":0.5,"pred":0.51},{"d":"06 Jul","actual":0.0,"pred":0.51},{"d":"07 Jul","actual":0.75,"pred":0.0},{"d":"08 Jul","actual":0.5,"pred":0.51},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"18 Jun","plan":3.5,"got":0.5,"why":"\u2014"},{"d":"20 Jun","plan":3.5,"got":0.6,"why":"\u2014"},{"d":"24 Jun","plan":3.0,"got":0.7,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Falhari Mixture","total":29.2,"days":21,"avg":1.39,"max":5.12,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":1.39},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"23 Jun","plan":5.0,"got":2.9,"why":"MACHINE_BREAKDOWN"},{"d":"18 Jun","plan":2.0,"got":1.3,"why":"\u2014"},{"d":"20 Jun","plan":2.0,"got":0.0,"why":"PLAN_CHANGE"}]},{"name":"Sev Bhujia","total":26.3,"days":43,"avg":0.61,"max":1.38,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.8,"pred":0.62},{"d":"07 Jul","actual":1.15,"pred":0.62},{"d":"08 Jul","actual":0.07,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.62},{"d":"14 Jul","actual":0.0,"pred":0.62},{"d":"15 Jul","actual":0.0,"pred":0.62},{"d":"16 Jul","actual":0.3,"pred":0.62},{"d":"17 Jul","actual":0.3,"pred":0.62}],"worst":[{"d":"02 Jul","plan":2.0,"got":1.4,"why":"PLAN_CHANGE"},{"d":"30 Jun","plan":1.5,"got":0.3,"why":"PLAN_CHANGE"},{"d":"06 Jul","plan":1.5,"got":0.8,"why":"MANPOWER_SHORT"}]},{"name":"Masala Boondi 180g","total":23.6,"days":60,"avg":0.39,"max":0.94,"test":[{"d":"04 Jul","actual":0.36,"pred":0.4},{"d":"06 Jul","actual":0.15,"pred":0.4},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.3,"pred":0.4},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"17 Jun","plan":3.0,"got":0.6,"why":"MANPOWER_SHORT"},{"d":"08 Jul","plan":2.0,"got":0.3,"why":"PLAN_CHANGE"},{"d":"22 Jun","plan":1.5,"got":0.2,"why":"RM_SHORTAGE"}]},{"name":"Lite Sticks","total":23.2,"days":46,"avg":0.5,"max":1.8,"test":[{"d":"04 Jul","actual":1.02,"pred":0.47},{"d":"06 Jul","actual":1.26,"pred":0.47},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.18,"pred":0.0},{"d":"09 Jul","actual":0.72,"pred":0.0},{"d":"10 Jul","actual":0.42,"pred":0.47},{"d":"11 Jul","actual":0.63,"pred":0.47},{"d":"13 Jul","actual":0.54,"pred":0.47},{"d":"14 Jul","actual":0.3,"pred":0.47},{"d":"15 Jul","actual":0.66,"pred":0.47},{"d":"16 Jul","actual":0.66,"pred":0.47},{"d":"17 Jul","actual":0.24,"pred":0.47}],"worst":[{"d":"02 Jul","plan":1.8,"got":0.3,"why":"RM_SHORTAGE"},{"d":"04 Jul","plan":1.8,"got":1.0,"why":"PLAN_CHANGE"},{"d":"10 Jul","plan":1.0,"got":0.4,"why":"\u2014"}]},{"name":"Let's Try Vrat Mota Chips","total":22.9,"days":35,"avg":0.65,"max":2.0,"test":[{"d":"04 Jul","actual":1.2,"pred":0.55},{"d":"06 Jul","actual":1.0,"pred":0.55},{"d":"07 Jul","actual":0.0,"pred":0.55},{"d":"08 Jul","actual":1.7,"pred":0.55},{"d":"09 Jul","actual":2.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"07 Jul","plan":2.0,"got":0.0,"why":"PLAN_CHANGE"},{"d":"02 May","plan":0.6,"got":0.3,"why":"MANPOWER_SHORT"},{"d":"04 May","plan":0.6,"got":0.4,"why":"\u2014"}]},{"name":"Crunchy Party Mix","total":19.1,"days":36,"avg":0.53,"max":1.6,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.53},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"29 Apr","plan":0.9,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"15 May","plan":0.9,"got":0.4,"why":"\u2014"},{"d":"27 May","plan":0.9,"got":0.4,"why":"\u2014"}]},{"name":"Let's Try Masala Chips 50g","total":15.0,"days":43,"avg":0.35,"max":0.82,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.39,"pred":0.34},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.5,"pred":0.34},{"d":"11 Jul","actual":0.82,"pred":0.34},{"d":"13 Jul","actual":0.23,"pred":0.34},{"d":"14 Jul","actual":0.1,"pred":0.34},{"d":"15 Jul","actual":0.51,"pred":0.34},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"14 Jul","plan":0.8,"got":0.1,"why":"PLAN_CHANGE"},{"d":"28 Apr","plan":0.7,"got":0.5,"why":"\u2014"},{"d":"13 Jul","plan":0.7,"got":0.2,"why":"\u2014"}]},{"name":"Let's Try Madras Mixture(Pouch)","total":14.3,"days":25,"avg":0.57,"max":1.0,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.5,"pred":0.58},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.5,"pred":0.58},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"06 Jun","plan":1.5,"got":0.5,"why":"\u2014"},{"d":"29 Apr","plan":1.2,"got":0.5,"why":"MANPOWER_SHORT"},{"d":"28 Apr","plan":1.0,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Khatta Meetha","total":14.3,"days":26,"avg":0.55,"max":1.1,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.55},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":1.1,"pred":0.55},{"d":"13 Jul","actual":0.0,"pred":0.55},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.12,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"13 May","plan":1.0,"got":0.0,"why":"\u2014"},{"d":"08 Jul","plan":1.0,"got":0.0,"why":"\u2014"},{"d":"13 Jul","plan":0.8,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Krunchy Dabbang Masala","total":14.1,"days":36,"avg":0.39,"max":0.9,"test":[{"d":"04 Jul","actual":0.0,"pred":0.38},{"d":"06 Jul","actual":0.0,"pred":0.38},{"d":"07 Jul","actual":0.9,"pred":0.38},{"d":"08 Jul","actual":0.4,"pred":0.38},{"d":"09 Jul","actual":0.1,"pred":0.38},{"d":"10 Jul","actual":0.0,"pred":0.38},{"d":"11 Jul","actual":0.44,"pred":0.38},{"d":"13 Jul","actual":0.0,"pred":0.38},{"d":"14 Jul","actual":0.42,"pred":0.38},{"d":"15 Jul","actual":0.11,"pred":0.0},{"d":"16 Jul","actual":0.53,"pred":0.38},{"d":"17 Jul","actual":0.44,"pred":0.0}],"worst":[{"d":"29 Jun","plan":1.0,"got":0.4,"why":"\u2014"},{"d":"06 Jul","plan":1.0,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"08 Jul","plan":1.0,"got":0.4,"why":"\u2014"}]},{"name":"Garlic Bhujia","total":13.4,"days":33,"avg":0.41,"max":0.81,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.41},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"30 Apr","plan":0.8,"got":0.4,"why":"\u2014"},{"d":"15 Jul","plan":0.5,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"01 May","plan":0.5,"got":0.0,"why":"POWER_FAILURE"}]},{"name":"Let's Try Bhujia","total":13.2,"days":47,"avg":0.28,"max":0.8,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.38,"pred":0.26},{"d":"13 Jul","actual":0.2,"pred":0.26},{"d":"14 Jul","actual":0.5,"pred":0.26},{"d":"15 Jul","actual":0.39,"pred":0.26},{"d":"16 Jul","actual":0.56,"pred":0.26},{"d":"17 Jul","actual":0.37,"pred":0.26}],"worst":[{"d":"11 Jun","plan":1.0,"got":0.6,"why":"\u2014"},{"d":"17 Jun","plan":0.8,"got":0.3,"why":"\u2014"},{"d":"13 Jun","plan":0.6,"got":0.2,"why":"\u2014"}]},{"name":"Let's Try Cream & Onion Chips 50g","total":12.2,"days":39,"avg":0.31,"max":0.7,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.27,"pred":0.3},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.3},{"d":"13 Jul","actual":0.0,"pred":0.3},{"d":"14 Jul","actual":0.7,"pred":0.3},{"d":"15 Jul","actual":0.52,"pred":0.3},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"22 May","plan":0.5,"got":0.0,"why":"RM_SHORTAGE"},{"d":"02 May","plan":0.4,"got":0.0,"why":"RM_SHORTAGE"},{"d":"04 May","plan":0.4,"got":0.3,"why":"\u2014"}]},{"name":"Let's Try Hing Jeera Chana","total":11.9,"days":31,"avg":0.38,"max":0.66,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.66,"pred":0.34},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.46,"pred":0.34},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.6,"pred":0.34},{"d":"13 Jul","actual":0.6,"pred":0.34},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.6,"pred":0.34},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"10 Jun","plan":0.8,"got":0.3,"why":"\u2014"},{"d":"02 May","plan":0.6,"got":0.3,"why":"MANPOWER_SHORT"},{"d":"23 May","plan":0.5,"got":0.3,"why":"\u2014"}]},{"name":"Pudina Makhana","total":11.7,"days":44,"avg":0.27,"max":0.52,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.33,"pred":0.26},{"d":"08 Jul","actual":0.17,"pred":0.0},{"d":"09 Jul","actual":0.34,"pred":0.26},{"d":"10 Jul","actual":0.2,"pred":0.26},{"d":"11 Jul","actual":0.0,"pred":0.26},{"d":"13 Jul","actual":0.0,"pred":0.26},{"d":"14 Jul","actual":0.41,"pred":0.26},{"d":"15 Jul","actual":0.42,"pred":0.26},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"11 Jul","plan":0.5,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"27 May","plan":0.4,"got":0.0,"why":"MACHINE_BREAKDOWN"},{"d":"01 Jul","plan":0.4,"got":0.2,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Flying Chilli Chips 50g","total":11.3,"days":33,"avg":0.34,"max":0.95,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.71,"pred":0.32},{"d":"07 Jul","actual":0.57,"pred":0.32},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"22 Apr","plan":0.8,"got":0.4,"why":"\u2014"},{"d":"27 Apr","plan":0.6,"got":0.4,"why":"\u2014"},{"d":"15 Jun","plan":0.6,"got":0.2,"why":"MACHINE_BREAKDOWN"}]},{"name":"Let's Try Masala Puffs","total":10.2,"days":38,"avg":0.27,"max":0.62,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.22,"pred":0.26},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.26},{"d":"11 Jul","actual":0.0,"pred":0.26},{"d":"13 Jul","actual":0.0,"pred":0.26},{"d":"14 Jul","actual":0.28,"pred":0.26},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.45,"pred":0.26},{"d":"17 Jul","actual":0.35,"pred":0.26}],"worst":[{"d":"10 Jul","plan":0.4,"got":0.0,"why":"PLAN_CHANGE"},{"d":"04 May","plan":0.3,"got":0.0,"why":"POWER_FAILURE"},{"d":"20 Jun","plan":0.3,"got":0.2,"why":"\u2014"}]},{"name":"Let's Try Pudina Rings","total":9.0,"days":33,"avg":0.27,"max":0.65,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.39,"pred":0.25},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.3,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.35,"pred":0.25},{"d":"14 Jul","actual":0.0,"pred":0.25},{"d":"15 Jul","actual":0.33,"pred":0.25},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.65,"pred":0.25}],"worst":[{"d":"14 Jul","plan":0.6,"got":0.0,"why":"MACHINE_BREAKDOWN"},{"d":"28 Apr","plan":0.2,"got":0.0,"why":"PLAN_CHANGE"},{"d":"13 Jun","plan":0.2,"got":0.0,"why":"PLAN_CHANGE"}]},{"name":"Aloo Bhujia","total":8.7,"days":30,"avg":0.29,"max":0.61,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.29},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"15 Jul","plan":0.6,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"19 Jun","plan":0.4,"got":0.0,"why":"\u2014"},{"d":"29 Jun","plan":0.4,"got":0.2,"why":"\u2014"}]},{"name":"Crunchy Soya Sticks","total":8.5,"days":32,"avg":0.27,"max":0.63,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.38,"pred":0.27},{"d":"13 Jul","actual":0.0,"pred":0.27},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.27},{"d":"16 Jul","actual":0.06,"pred":0.27},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"02 Jun","plan":0.7,"got":0.1,"why":"MANPOWER_SHORT"},{"d":"05 May","plan":0.5,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"12 May","plan":0.5,"got":0.3,"why":"\u2014"}]},{"name":"Garlic Ribbon","total":7.0,"days":30,"avg":0.23,"max":0.5,"test":[{"d":"04 Jul","actual":0.34,"pred":0.23},{"d":"06 Jul","actual":0.47,"pred":0.23},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.07,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"30 Apr","plan":0.3,"got":0.1,"why":"\u2014"},{"d":"02 May","plan":0.3,"got":0.2,"why":"\u2014"},{"d":"04 Jun","plan":0.3,"got":0.1,"why":"\u2014"}]},{"name":"Peri Peri Makhana","total":6.9,"days":31,"avg":0.22,"max":0.53,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.22,"pred":0.21},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.41,"pred":0.21},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.21},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.43,"pred":0.21},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"05 Jun","plan":0.4,"got":0.2,"why":"\u2014"},{"d":"13 Jul","plan":0.3,"got":0.0,"why":"MACHINE_BREAKDOWN"},{"d":"28 Apr","plan":0.3,"got":0.0,"why":"PLAN_CHANGE"}]},{"name":"Let's try Bhujia (30g)","total":6.5,"days":28,"avg":0.23,"max":0.7,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.12,"pred":0.25},{"d":"07 Jul","actual":0.12,"pred":0.25},{"d":"08 Jul","actual":0.36,"pred":0.25},{"d":"09 Jul","actual":0.19,"pred":0.25},{"d":"10 Jul","actual":0.16,"pred":0.25},{"d":"11 Jul","actual":0.3,"pred":0.25},{"d":"13 Jul","actual":0.16,"pred":0.25},{"d":"14 Jul","actual":0.3,"pred":0.25},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.15,"pred":0.25}],"worst":[{"d":"25 Jun","plan":0.6,"got":0.1,"why":"\u2014"},{"d":"28 May","plan":0.4,"got":0.1,"why":"\u2014"},{"d":"18 Jun","plan":0.4,"got":0.2,"why":"\u2014"}]},{"name":"Dal Biji","total":6.1,"days":19,"avg":0.32,"max":0.69,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.34,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.34,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.32},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"30 Apr","plan":0.4,"got":0.0,"why":"PLAN_CHANGE"},{"d":"15 May","plan":0.4,"got":0.0,"why":"PLAN_CHANGE"},{"d":"18 May","plan":0.4,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Nimbu Chataka Bhujia(Pouch)","total":5.9,"days":21,"avg":0.28,"max":0.53,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"14 May","plan":0.5,"got":0.2,"why":"MANPOWER_SHORT"},{"d":"06 May","plan":0.4,"got":0.0,"why":"\u2014"},{"d":"12 May","plan":0.4,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Navratan Mixture","total":4.4,"days":17,"avg":0.26,"max":0.4,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"27 Apr","plan":0.3,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"27 Jun","plan":0.3,"got":0.0,"why":"PLAN_CHANGE"},{"d":"07 May","plan":0.2,"got":0.0,"why":"RM_SHORTAGE"}]},{"name":"Let's Try Bhel Mixture 180g","total":4.3,"days":15,"avg":0.29,"max":0.7,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.29},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.3,"pred":0.29},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.29}],"worst":[{"d":"29 Apr","plan":0.6,"got":0.3,"why":"\u2014"},{"d":"28 Apr","plan":0.5,"got":0.0,"why":"MANPOWER_SHORT"},{"d":"15 May","plan":0.5,"got":0.0,"why":"\u2014"}]},{"name":"Let's Try Teekha Tadka Makhana Puffs","total":4.3,"days":21,"avg":0.21,"max":0.6,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.12,"pred":0.19},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.19},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.21,"pred":0.19},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.6,"pred":0.19}],"worst":[{"d":"13 Jul","plan":0.3,"got":0.0,"why":"MACHINE_BREAKDOWN"},{"d":"16 May","plan":0.1,"got":0.0,"why":"PLAN_CHANGE"},{"d":"18 Jun","plan":0.1,"got":0.0,"why":"MANPOWER_SHORT"}]},{"name":"Let's Try Cream & Onion Makhana Puffs","total":4.2,"days":23,"avg":0.18,"max":0.42,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.2,"pred":0.17},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.17},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.42,"pred":0.17},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"13 Jul","plan":0.3,"got":0.0,"why":"MACHINE_BREAKDOWN"},{"d":"25 May","plan":0.2,"got":0.0,"why":"\u2014"},{"d":"16 May","plan":0.1,"got":0.0,"why":"PLAN_CHANGE"}]},{"name":"Pepper Sticks","total":2.9,"days":21,"avg":0.14,"max":0.22,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.0},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.0,"pred":0.0},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.1,"pred":0.0},{"d":"13 Jul","actual":0.0,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.06,"pred":0.0},{"d":"17 Jul","actual":0.14,"pred":0.14}],"worst":[{"d":"05 Jun","plan":0.2,"got":0.1,"why":"\u2014"},{"d":"27 Apr","plan":0.2,"got":0.1,"why":"\u2014"},{"d":"30 Apr","plan":0.2,"got":0.1,"why":"\u2014"}]},{"name":"Pudina Waffer","total":2.4,"days":19,"avg":0.13,"max":0.29,"test":[{"d":"04 Jul","actual":0.0,"pred":0.0},{"d":"06 Jul","actual":0.0,"pred":0.12},{"d":"07 Jul","actual":0.0,"pred":0.0},{"d":"08 Jul","actual":0.29,"pred":0.12},{"d":"09 Jul","actual":0.0,"pred":0.0},{"d":"10 Jul","actual":0.0,"pred":0.0},{"d":"11 Jul","actual":0.0,"pred":0.0},{"d":"13 Jul","actual":0.04,"pred":0.0},{"d":"14 Jul","actual":0.0,"pred":0.0},{"d":"15 Jul","actual":0.0,"pred":0.0},{"d":"16 Jul","actual":0.0,"pred":0.0},{"d":"17 Jul","actual":0.0,"pred":0.0}],"worst":[{"d":"13 May","plan":0.3,"got":0.1,"why":"MANPOWER_SHORT"},{"d":"09 May","plan":0.2,"got":0.1,"why":"\u2014"},{"d":"14 May","plan":0.2,"got":0.0,"why":"MANPOWER_SHORT"}]}]};
const P = {"skus":["Roasted Channa","Kerla Garlic Mixture","Lite Multigrain Mixture","Let's Try Sattu","Masala Peanut 160 G","Butter Murruku","Salted Peanut 160 G","Let's Try Sabudana Mixture","Navratan Mixture 28","Aloo Bhujia 28","Garlic Bhujia 28","Peanut Party Mix 28","Onion Bhujia 28","Crunchy Party Mix 28","Aloo waffers","Lite Chips","Let's Try Cheese Balls","Let's Try Plain Boondi 120g","Let's Try Falhari Mixture","Sev Bhujia","Masala Boondi 180g","Lite Sticks","Let's Try Vrat Mota Chips","Crunchy Party Mix","Let's Try Masala Chips 50g","Let's Try Madras Mixture(Pouch)","Khatta Meetha","Let's Try Krunchy Dabbang Masala","Garlic Bhujia","Let's Try Bhujia","Let's Try Cream & Onion Chips 50g","Let's Try Hing Jeera Chana","Pudina Makhana","Let's Try Flying Chilli Chips 50g","Let's Try Masala Puffs","Let's Try Pudina Rings","Aloo Bhujia","Crunchy Soya Sticks","Garlic Ribbon","Peri Peri Makhana","Let's try Bhujia (30g)","Dal Biji","Let's Try Nimbu Chataka Bhujia(Pouch)","Navratan Mixture","Let's Try Bhel Mixture 180g","Let's Try Teekha Tadka Makhana Puffs","Let's Try Cream & Onion Makhana Puffs","Pepper Sticks","Pudina Waffer"],"dates":["21 Apr","22 Apr","23 Apr","24 Apr","25 Apr","27 Apr","28 Apr","29 Apr","30 Apr","01 May","02 May","04 May","05 May","06 May","07 May","08 May","09 May","11 May","12 May","13 May","14 May","15 May","16 May","18 May","19 May","20 May","21 May","22 May","23 May","25 May","26 May","27 May","28 May","29 May","30 May","01 Jun","02 Jun","03 Jun","04 Jun","05 Jun","06 Jun","08 Jun","09 Jun","10 Jun","11 Jun","12 Jun","13 Jun","15 Jun","16 Jun","17 Jun","18 Jun","19 Jun","20 Jun","22 Jun","23 Jun","24 Jun","25 Jun","26 Jun","27 Jun","29 Jun","30 Jun","01 Jul","02 Jul","03 Jul","04 Jul","06 Jul","07 Jul","08 Jul","09 Jul","10 Jul","11 Jul","13 Jul","14 Jul","15 Jul","16 Jul","17 Jul"],"dow":[1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4,5,0,1,2,3,4],"matrix":[[5.0,4.0,3.0,5.0,5.0,7.0,0.0,6.0,2.5,5.5,6.0,0.0,5.0,6.0,6.5,0.0,4.0,4.0,5.0,7.0,5.0,0.0,5.2,6.5,0.0,7.0,0.0,5.37,6.0,4.2,4.1,4.0,5.5,2.86,5.0,6.7,1.5,6.3,4.5,4.68,1.0,5.5,5.5,5.5,0.0,7.5,1.5,4.0,5.0,3.5,4.75,2.0,4.23,5.5,3.5,6.3,7.5,5.5,5.7,10.2,0.0,6.0,3.2,10.5,5.7,2.12,0.0,3.5,5.5,7.8,4.2,8.2,3.5,8.0,7.0,5.0],[0.0,0.0,1.0,1.25,2.08,1.04,1.04,1.91,1.56,1.83,0.78,1.04,1.56,1.56,1.82,0.5,1.04,1.3,0.52,1.3,2.34,2.08,1.82,2.08,1.82,2.34,0.78,2.08,2.86,2.08,2.34,1.0,2.5,1.3,2.08,1.56,1.82,2.08,1.82,1.5,1.56,1.74,1.5,2.08,1.82,2.08,2.05,2.5,2.6,1.0,3.61,0.0,0.0,0.0,0.0,0.5,0.0,0.0,1.5,3.25,0.0,0.25,0.0,2.25,1.25,1.75,0.75,1.0,0.0,2.0,3.25,0.75,0.75,0.5,1.25,1.25],[0.58,0.99,0.99,1.49,1.92,1.49,1.49,3.0,1.6,0.48,1.7,0.0,1.6,1.92,1.98,1.49,1.65,1.65,1.65,0.99,0.49,0.66,0.99,1.6,1.0,0.91,0.0,2.0,3.2,2.64,0.0,1.28,1.44,1.6,1.6,2.0,1.0,0.5,3.72,3.2,3.04,2.4,2.4,2.4,1.96,2.0,1.6,2.7,0.0,1.6,0.0,3.2,3.5,0.0,0.0,1.5,0.0,2.4,0.0,1.92,2.4,0.0,0.0,2.0,1.28,0.0,1.92,0.0,0.0,0.0,0.0,1.0,1.0,1.5,1.12,1.0],[1.7,2.5,1.1,2.7,1.2,2.0,1.2,2.8,1.2,2.2,1.5,1.5,1.8,1.7,2.0,1.3,1.3,0.5,1.8,1.8,1.9,1.2,1.2,1.3,2.11,0.8,1.3,1.3,1.4,1.5,1.05,1.4,1.2,1.6,1.4,0.0,1.2,1.5,1.35,1.6,1.1,1.51,1.4,1.5,0.0,0.0,1.3,0.0,1.2,1.49,1.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.35,0.0,0.0,1.2,0.0,0.0,0.0,1.2,1.8,2.2,1.8,2.2,1.4,0.21,2.12,1.7,0.0,1.5],[0.0,0.0,1.0,1.2,2.02,1.0,1.5,0.0,0.0,0.0,0.0,1.1,1.49,3.02,1.0,1.6,1.78,1.87,2.16,1.25,2.69,1.5,1.01,1.0,0.8,0.0,0.0,0.72,1.0,2.0,1.0,0.0,0.0,1.01,2.5,1.0,1.0,1.0,1.6,1.5,1.01,1.5,0.0,1.01,1.54,0.0,1.0,0.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,0.0,1.0,0.0,2.0,0.0,2.0,1.0,2.0,1.5,1.0,0.0,0.0,0.0,0.0,1.5,0.0,1.0,0.0,0.0,0.0,1.5],[0.45,0.45,0.86,1.04,1.15,0.16,0.79,0.99,0.54,0.0,1.22,0.63,1.62,0.86,0.56,1.08,1.35,1.01,0.58,2.34,1.13,1.98,0.99,0.32,0.43,0.5,1.04,1.17,0.67,1.26,0.72,1.08,0.95,1.04,1.53,1.01,1.1,1.13,1.1,0.5,1.57,0.74,0.88,0.77,0.0,0.43,0.0,0.0,0.58,0.0,0.83,0.0,0.11,1.64,1.39,0.77,1.39,1.54,1.37,0.86,1.47,1.97,1.11,1.17,0.31,0.0,0.0,0.0,0.0,0.36,0.0,0.5,0.0,1.04,0.0,0.54],[0.12,0.0,1.5,1.2,1.0,1.5,1.0,0.0,0.0,0.53,2.0,2.0,1.5,0.0,2.0,1.0,0.0,1.5,2.0,1.0,1.0,0.0,0.0,1.0,0.5,1.0,1.0,1.12,1.0,1.0,2.0,0.0,0.5,1.5,2.5,1.0,0.0,1.0,1.6,0.0,1.0,1.0,0.0,1.0,1.5,1.93,0.0,1.0,2.0,0.2,0.0,0.0,0.0,2.5,2.0,0.0,1.0,1.0,0.0,0.0,2.0,0.0,0.0,0.0,2.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.5],[0.0,0.0,0.64,0.0,0.6,0.0,0.0,0.0,0.0,0.0,0.0,1.2,0.0,0.0,0.0,0.0,0.6,0.0,0.0,0.0,1.2,0.0,0.0,0.0,0.0,0.45,1.2,0.0,0.0,0.0,0.6,0.9,1.5,0.0,0.9,0.0,1.2,0.95,0.0,0.0,0.0,0.0,0.0,1.5,1.5,1.5,1.5,0.0,1.5,2.0,0.0,0.0,0.0,1.2,1.5,1.5,4.5,0.0,0.0,0.0,0.0,0.0,6.0,0.0,1.2,2.1,0.0,0.0,1.5,4.2,0.75,1.8,1.5,1.5,0.0,3.0],[0.78,0.52,0.52,0.0,0.9,0.0,0.0,0.0,0.0,0.0,0.6,0.78,0.48,0.0,0.0,0.48,0.52,0.52,0.0,0.78,0.0,0.52,0.26,0.6,0.7,0.6,0.8,0.7,0.0,0.9,0.6,0.3,0.9,0.9,0.9,0.9,0.9,0.6,0.7,0.9,0.9,0.85,0.75,0.7,1.6,1.0,1.15,0.95,1.5,0.8,1.5,0.9,0.0,1.0,1.0,0.85,1.25,1.25,0.0,1.25,1.25,1.25,0.0,0.5,0.5,0.75,0.75,0.0,0.5,0.5,0.5,0.5,0.75,0.5,0.75,0.0],[0.31,0.51,0.41,0.4,0.41,0.0,0.0,0.0,0.19,0.11,0.31,0.41,0.2,0.36,0.0,0.36,0.41,0.27,0.41,0.29,0.15,0.61,0.47,0.26,0.2,0.61,1.07,0.51,0.62,0.87,0.6,0.82,0.6,1.11,1.01,1.41,0.81,0.66,1.26,1.51,0.81,1.48,1.63,1.16,1.26,1.16,0.95,1.36,0.31,1.26,0.62,1.26,0.61,0.71,1.17,0.61,0.77,0.71,0.46,0.31,0.86,0.61,0.57,0.71,0.61,0.56,0.2,0.61,0.61,0.41,0.0,0.41,0.61,0.66,0.61,0.0],[0.05,0.0,0.54,0.22,0.76,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.43,0.36,0.0,0.49,0.54,0.5,0.49,0.4,0.67,0.86,0.86,0.77,0.41,0.82,0.67,0.46,0.82,0.71,1.21,0.61,0.5,0.51,0.81,1.47,0.71,1.11,1.26,1.77,1.36,1.2,1.36,0.86,1.66,1.03,0.8,1.58,0.31,0.88,0.51,0.88,0.2,0.82,0.05,0.65,0.72,0.77,0.48,0.82,0.62,0.72,0.0,0.86,1.17,0.72,0.43,0.77,0.66,0.41,0.0,0.2,0.0,0.61,0.0,0.82],[0.45,0.45,0.45,0.45,0.45,0.45,0.45,0.0,0.0,0.0,0.0,0.9,0.45,0.45,0.0,0.45,0.45,0.9,0.0,1.35,0.0,0.9,0.9,1.35,0.0,1.35,0.9,0.9,0.45,0.0,0.45,0.9,0.45,0.0,0.45,0.45,0.9,0.9,0.9,0.9,0.9,0.9,1.15,0.9,0.45,1.35,0.45,0.9,0.9,0.9,0.45,0.45,0.45,1.35,0.0,0.0,0.9,0.45,0.9,0.9,0.45,0.9,0.45,0.45,0.45,0.45,0.45,0.45,0.45,0.4,0.45,0.45,0.45,0.45,0.45,0.45],[0.32,0.0,0.22,0.65,0.0,0.0,0.0,0.0,0.0,0.13,0.0,0.4,0.32,0.38,0.0,0.34,0.22,0.0,0.43,0.29,0.61,0.47,0.32,0.15,0.31,0.71,1.13,0.61,0.62,0.87,0.82,0.82,0.46,0.4,0.6,1.17,0.8,1.0,0.75,0.91,0.76,0.93,1.81,1.16,0.81,0.88,1.25,1.81,0.81,0.82,0.31,1.42,0.72,1.17,0.77,0.41,0.77,0.87,0.31,0.77,0.61,0.66,0.51,0.71,0.71,0.3,0.31,0.61,0.61,0.41,0.51,0.0,0.0,0.31,0.0,0.31],[0.35,0.4,0.4,0.7,0.8,0.4,0.0,0.0,0.0,0.8,0.0,0.8,0.8,0.4,0.0,0.6,0.8,0.8,0.0,0.4,0.8,0.4,1.2,0.8,0.75,0.9,0.9,0.75,1.2,0.0,0.4,0.4,0.0,0.8,0.4,0.4,0.8,0.75,0.9,0.8,0.8,0.9,0.0,0.9,0.75,1.2,0.75,0.8,0.9,0.4,0.8,0.4,0.0,1.2,0.0,0.4,0.4,0.4,0.45,0.4,0.4,0.4,0.4,0.4,0.85,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.34,0.4,0.4,0.4],[0.0,0.0,0.09,0.1,0.0,0.31,0.0,0.0,0.81,0.0,0.63,0.0,0.64,0.41,0.63,0.45,0.32,0.21,0.5,0.32,0.14,0.4,0.47,0.2,0.49,0.36,0.24,0.0,0.0,0.0,0.48,0.24,0.4,0.34,0.53,0.35,0.4,0.43,0.38,0.35,0.68,0.62,0.92,0.82,0.61,0.59,0.0,0.36,0.3,0.24,0.53,0.35,0.0,0.46,0.31,0.47,0.73,0.78,0.74,1.21,0.68,0.68,1.25,1.91,1.88,0.0,0.35,0.99,1.54,0.92,0.0,0.0,0.3,0.27,1.06,1.53],[0.0,0.0,0.0,0.0,0.48,0.18,0.27,0.21,0.12,0.24,0.6,0.6,0.3,0.51,0.51,0.51,0.51,0.51,0.51,0.51,0.0,0.0,0.0,0.48,0.0,0.6,0.51,0.24,0.25,0.5,0.0,0.0,0.0,0.0,0.5,0.3,0.45,0.2,0.5,0.48,0.51,0.5,0.0,0.45,1.02,0.42,0.8,0.0,0.0,0.9,0.8,0.0,0.0,0.54,0.2,0.6,0.6,0.21,0.0,0.51,0.54,0.3,1.86,1.38,0.54,1.14,0.27,0.0,0.0,1.64,1.37,0.31,0.27,0.93,0.54,1.38],[0.0,0.26,0.24,0.58,0.8,0.3,0.39,0.0,0.0,0.61,0.8,0.18,0.57,0.9,0.0,0.4,0.47,0.4,0.63,0.58,0.0,0.0,0.0,0.0,0.3,0.55,1.1,0.53,2.05,0.0,1.0,0.0,0.8,0.85,0.65,0.8,0.82,0.0,0.32,0.0,0.0,0.0,0.0,0.0,0.55,0.0,1.0,0.55,0.0,0.55,0.0,0.0,0.55,0.0,0.45,0.43,0.4,0.5,0.58,0.4,0.0,0.5,1.45,0.71,0.0,1.23,0.0,0.0,0.0,0.0,0.0,0.75,0.74,0.3,1.2,0.5],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.9,0.4,0.53,0.1,0.23,0.5,0.41,0.0,0.4,0.0,0.3,0.5,0.3,0.3,0.3,0.5,0.5,0.73,0.2,0.5,0.81,1.36,1.06,0.75,0.85,0.5,0.35,0.25,0.5,0.4,0.68,0.25,0.25,0.25,0.5,0.52,0.3,0.5,0.2,0.35,0.46,0.85,0.34,0.45,0.25,0.6,0.25,0.25,0.65,1.0,0.94,0.25,0.35,0.85,0.25,1.06,0.75,0.5,0.0,0.75,0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.3,0.6,0.0,0.0,0.31,0.3,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.6,0.0,0.0,0.0,0.0,0.0,0.6,0.3,0.4,0.4,0.0,0.0,0.0,1.0,0.0,0.0,0.0,0.0,0.0,0.0,0.28,0.0,1.0,0.0,0.0,0.5,1.3,2.64,0.0,4.0,2.88,4.0,0.0,5.12,0.32,0.0,2.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.19,0.29,0.43,0.0,0.53,0.3,0.2,0.0,0.3,0.44,0.6,0.0,0.36,0.51,0.48,0.05,0.0,0.0,0.48,0.15,0.0,1.0,0.0,1.02,0.15,0.51,0.2,1.02,1.02,1.02,0.77,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.48,0.75,1.0,1.0,0.0,1.0,0.0,0.77,0.0,0.5,0.61,1.15,0.0,0.0,0.91,1.0,0.0,0.77,0.0,0.0,0.0,0.0,0.3,0.0,1.38,0.0,0.0,0.8,1.15,0.07,0.0,0.0,0.0,0.0,0.0,0.0,0.3,0.3],[0.0,0.5,0.18,0.0,0.25,0.16,0.31,0.4,0.55,0.55,0.55,0.23,0.45,0.55,0.5,0.3,0.17,0.25,0.2,0.3,0.4,0.3,0.4,0.15,0.35,0.2,0.35,0.25,0.58,0.45,0.0,0.83,0.38,0.4,0.37,0.4,0.0,0.25,0.17,0.4,0.4,0.72,0.75,0.6,0.4,0.4,0.4,0.38,0.25,0.6,0.22,0.4,0.46,0.2,0.4,0.5,0.75,0.94,0.0,0.0,0.25,0.38,0.0,0.4,0.36,0.15,0.0,0.3,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.0,0.0,0.48,0.0,0.15,0.15,0.15,0.24,0.6,0.6,0.3,0.0,0.39,0.3,0.21,0.0,0.3,0.0,0.3,0.0,0.21,0.28,0.0,0.54,0.3,0.5,0.0,0.0,0.0,0.0,0.8,0.39,0.5,0.5,0.0,0.0,0.4,0.48,0.0,0.3,0.42,0.42,0.0,0.0,0.51,0.0,0.0,0.0,0.8,0.0,0.0,0.81,0.0,0.0,0.6,0.0,0.81,0.0,0.0,1.8,0.27,0.72,1.02,1.26,0.0,0.18,0.72,0.42,0.63,0.54,0.3,0.66,0.66,0.24],[0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.3,0.2,0.0,0.3,0.4,0.4,0.0,0.0,0.6,0.4,0.0,0.4,0.0,0.3,0.0,0.3,0.0,0.0,0.0,0.3,0.6,0.0,0.0,0.6,0.0,0.6,0.4,0.6,0.3,0.0,1.0,0.0,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.53,0.53,0.56,0.53,0.56,0.0,0.5,0.56,1.11,1.0,1.78,0.0,0.0,0.0,0.0,0.0,1.2,1.0,0.0,1.7,2.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.45,0.0,0.8,0.9,0.4,0.0,1.6,0.0,0.0,0.0,0.0,0.0,0.0,0.45,0.0,0.6,0.4,0.4,0.0,1.2,0.0,0.4,0.0,0.0,0.45,0.3,0.45,0.45,0.0,0.0,0.4,0.4,0.8,0.4,0.0,0.4,0.4,0.45,0.3,0.0,0.4,0.3,0.4,0.45,0.45,0.0,0.45,0.8,1.1,0.4,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.35,0.4,0.0,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.41,0.5,0.48,0.24,0.48,0.25,0.0,0.42,0.0,0.31,0.0,0.0,0.2,0.25,0.0,0.35,0.0,0.0,0.28,0.22,0.0,0.19,0.4,0.33,0.22,0.0,0.0,0.18,0.21,0.34,0.0,0.34,0.24,0.21,0.0,0.0,0.0,0.0,0.32,0.54,0.0,0.0,0.0,0.2,0.14,0.0,0.0,0.34,0.45,0.38,0.0,0.82,0.34,0.35,0.0,0.45,0.32,0.0,0.53,0.0,0.22,0.0,0.0,0.39,0.0,0.0,0.0,0.5,0.82,0.23,0.1,0.51,0.0,0.0],[0.0,0.0,0.0,0.3,0.0,0.0,0.0,0.5,0.5,0.0,1.0,0.0,0.0,0.25,0.0,0.5,0.0,0.0,0.5,0.5,0.0,0.5,0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.5,0.25,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.75,0.5,0.75,0.0,0.5,0.5,0.0,0.0,0.5,0.0,1.0,0.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,1.0,0.0,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0],[0.39,0.0,0.5,0.42,0.42,0.0,0.42,0.0,0.42,0.42,0.0,0.0,0.0,0.0,0.0,0.45,0.0,0.45,0.0,0.0,0.0,0.0,0.39,0.9,0.0,0.0,0.45,0.45,0.0,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.5,0.0,1.0,0.0,0.45,0.39,0.0,0.0,0.0,0.45,0.0,0.0,0.5,0.5,0.5,1.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1.1,0.0,0.0,0.0,0.12,0.0],[0.65,0.58,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.56,0.44,0.3,0.3,0.0,0.0,0.2,0.15,0.2,0.4,0.0,0.6,0.27,0.34,0.49,0.25,0.34,0.61,0.0,0.0,0.42,0.34,0.0,0.09,0.0,0.0,0.0,0.0,0.0,0.5,0.58,0.0,0.43,0.0,0.0,0.5,0.0,0.0,0.31,0.0,0.0,0.3,0.41,0.0,0.0,0.0,0.0,0.0,0.0,0.9,0.4,0.1,0.0,0.44,0.0,0.42,0.11,0.53,0.44],[0.0,0.26,0.0,0.0,0.76,0.32,0.81,0.32,0.43,0.0,0.54,0.0,0.0,0.7,0.59,0.49,0.49,0.36,0.49,0.36,0.31,0.0,0.0,0.0,0.2,0.2,0.4,0.46,0.0,0.0,0.32,0.0,0.41,0.4,0.15,0.3,0.5,0.4,0.4,0.0,0.0,0.25,0.0,0.0,0.0,0.0,0.2,0.0,0.5,0.4,0.0,0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.24,0.24,0.24,0.0,0.24,0.12,0.15,0.0,0.0,0.24,0.0,0.24,0.24,0.0,0.24,0.0,0.0,0.15,0.0,0.0,0.2,0.0,0.24,0.32,0.24,0.15,0.15,0.24,0.24,0.24,0.15,0.0,0.0,0.15,0.24,0.15,0.24,0.39,0.15,0.24,0.24,0.3,0.39,0.1,0.63,0.3,0.25,0.67,0.8,0.34,0.36,0.12,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.38,0.2,0.5,0.39,0.56,0.37],[0.0,0.0,0.43,0.25,0.43,0.28,0.52,0.3,0.0,0.26,0.0,0.26,0.0,0.0,0.12,0.0,0.18,0.21,0.21,0.0,0.28,0.23,0.2,0.18,0.18,0.28,0.27,0.0,0.0,0.18,0.15,0.34,0.4,0.28,0.35,0.23,0.0,0.0,0.0,0.57,0.45,0.0,0.0,0.0,0.31,0.55,0.0,0.0,0.0,0.0,0.24,0.38,0.0,0.0,0.34,0.21,0.0,0.2,0.0,0.0,0.0,0.48,0.0,0.0,0.0,0.0,0.27,0.0,0.0,0.0,0.0,0.0,0.7,0.52,0.0,0.0],[0.0,0.0,0.0,0.0,0.3,0.27,0.3,0.0,0.3,0.3,0.3,0.0,0.3,0.0,0.3,0.3,0.0,0.0,0.0,0.3,0.0,0.0,0.0,0.3,0.0,0.0,0.0,0.0,0.3,0.3,0.0,0.0,0.0,0.3,0.0,0.0,0.27,0.0,0.1,0.6,0.0,0.44,0.0,0.3,0.0,0.0,0.3,0.0,0.0,0.65,0.0,0.55,0.0,0.31,0.31,0.62,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.33,0.0,0.66,0.0,0.46,0.0,0.0,0.6,0.6,0.0,0.6,0.0,0.0],[0.52,0.0,0.2,0.2,0.4,0.33,0.0,0.36,0.21,0.4,0.43,0.0,0.25,0.0,0.08,0.0,0.0,0.16,0.22,0.0,0.0,0.11,0.0,0.22,0.0,0.0,0.1,0.34,0.23,0.17,0.13,0.0,0.13,0.23,0.32,0.21,0.14,0.34,0.0,0.4,0.35,0.43,0.3,0.33,0.12,0.34,0.0,0.0,0.0,0.0,0.0,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.21,0.44,0.0,0.22,0.0,0.16,0.0,0.0,0.33,0.17,0.34,0.2,0.0,0.0,0.41,0.42,0.0,0.0],[0.8,0.36,0.95,0.87,0.83,0.39,0.08,0.57,0.7,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.21,0.18,0.0,0.2,0.14,0.32,0.07,0.15,0.15,0.0,0.0,0.23,0.0,0.0,0.0,0.18,0.3,0.22,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.15,0.2,0.0,0.2,0.16,0.15,0.0,0.0,0.0,0.27,0.0,0.19,0.29,0.0,0.0,0.0,0.0,0.0,0.0,0.34,0.0,0.0,0.71,0.57,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.31,0.21,0.21,0.0,0.62,0.31,0.32,0.0,0.0,0.0,0.23,0.0,0.0,0.0,0.34,0.25,0.27,0.0,0.0,0.0,0.32,0.12,0.0,0.23,0.2,0.1,0.0,0.45,0.2,0.0,0.22,0.21,0.26,0.0,0.2,0.2,0.14,0.23,0.0,0.0,0.0,0.32,0.0,0.26,0.0,0.4,0.0,0.2,0.0,0.0,0.0,0.1,0.2,0.0,0.21,0.0,0.33,0.0,0.33,0.0,0.0,0.0,0.0,0.35,0.0,0.0,0.22,0.0,0.0,0.0,0.0,0.0,0.28,0.0,0.45,0.35],[0.0,0.0,0.19,0.0,0.34,0.22,0.0,0.0,0.0,0.22,0.21,0.0,0.0,0.13,0.33,0.24,0.0,0.12,0.32,0.0,0.51,0.0,0.23,0.3,0.2,0.0,0.15,0.43,0.54,0.15,0.14,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.35,0.12,0.13,0.0,0.2,0.0,0.0,0.0,0.3,0.0,0.0,0.21,0.0,0.0,0.0,0.2,0.0,0.35,0.0,0.0,0.0,0.0,0.0,0.0,0.39,0.0,0.3,0.0,0.35,0.0,0.33,0.0,0.65],[0.0,0.0,0.0,0.31,0.2,0.31,0.26,0.0,0.3,0.2,0.3,0.0,0.16,0.0,0.61,0.29,0.2,0.34,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.36,0.2,0.2,0.0,0.58,0.0,0.11,0.0,0.15,0.0,0.4,0.0,0.2,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.3,0.4,0.5,0.4,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.2,0.2,0.0,0.0,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.2,0.0,0.1,0.15,0.0,0.57,0.0,0.3,0.0,0.3,0.0,0.0,0.3,0.0,0.2,0.0,0.32,0.0,0.15,0.26,0.38,0.0,0.0,0.1,0.32,0.11,0.13,0.56,0.0,0.27,0.03,0.0,0.49,0.0,0.1,0.18,0.15,0.0,0.63,0.0,0.0,0.0,0.5,0.08,0.25,0.0,0.0,0.0,0.22,0.4,0.0,0.35,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.38,0.0,0.0,0.0,0.06,0.0],[0.18,0.0,0.0,0.0,0.22,0.07,0.0,0.0,0.11,0.0,0.16,0.0,0.2,0.18,0.2,0.0,0.2,0.0,0.38,0.0,0.36,0.32,0.07,0.0,0.0,0.36,0.0,0.13,0.0,0.11,0.18,0.0,0.0,0.0,0.0,0.22,0.0,0.0,0.14,0.25,0.0,0.18,0.0,0.0,0.31,0.18,0.0,0.0,0.0,0.0,0.22,0.32,0.35,0.0,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.0,0.34,0.47,0.0,0.0,0.0,0.0,0.07,0.0,0.0,0.0,0.0,0.0],[0.0,0.2,0.21,0.21,0.2,0.3,0.0,0.23,0.17,0.0,0.22,0.0,0.15,0.07,0.12,0.0,0.0,0.15,0.23,0.0,0.0,0.0,0.0,0.24,0.0,0.0,0.1,0.0,0.29,0.11,0.15,0.0,0.0,0.0,0.0,0.0,0.23,0.0,0.16,0.2,0.4,0.42,0.18,0.0,0.13,0.0,0.0,0.0,0.0,0.0,0.0,0.05,0.0,0.0,0.0,0.0,0.0,0.53,0.0,0.0,0.21,0.0,0.0,0.0,0.0,0.0,0.22,0.0,0.41,0.0,0.0,0.0,0.0,0.43,0.0,0.0],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.27,0.24,0.15,0.0,0.0,0.24,0.0,0.0,0.0,0.0,0.11,0.3,0.0,0.15,0.0,0.1,0.15,0.0,0.0,0.2,0.24,0.12,0.0,0.0,0.7,0.56,0.12,0.2,0.36,0.32,0.16,0.0,0.0,0.0,0.0,0.12,0.12,0.36,0.19,0.16,0.3,0.16,0.3,0.0,0.0,0.15],[0.0,0.0,0.0,0.0,0.0,0.27,0.0,0.0,0.0,0.0,0.69,0.0,0.0,0.32,0.0,0.0,0.0,0.32,0.0,0.0,0.0,0.0,0.3,0.0,0.0,0.0,0.2,0.0,0.0,0.24,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.0,0.28,0.0,0.28,0.0,0.0,0.0,0.4,0.0,0.0,0.35,0.0,0.3,0.0,0.3,0.0,0.0,0.34,0.0,0.32,0.0,0.0,0.0,0.0,0.0,0.34,0.0,0.0,0.0,0.0,0.0,0.34,0.0,0.34,0.0,0.0,0.0,0.0],[0.0,0.24,0.0,0.0,0.0,0.24,0.0,0.3,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.16,0.0,0.0,0.0,0.0,0.19,0.31,0.0,0.31,0.2,0.0,0.0,0.51,0.25,0.0,0.0,0.36,0.0,0.26,0.0,0.0,0.0,0.0,0.26,0.0,0.0,0.0,0.0,0.1,0.29,0.19,0.25,0.0,0.0,0.26,0.0,0.0,0.0,0.0,0.53,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.0,0.0,0.3,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.3,0.0,0.0,0.3,0.26,0.26,0.0,0.0,0.0,0.0,0.26,0.0,0.2,0.3,0.2,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.2,0.0,0.3,0.0,0.0,0.1,0.3,0.0,0.0,0.0,0.35,0.0,0.0,0.0,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.35,0.3,0.0,0.0,0.18,0.0,0.17,0.0,0.17,0.0,0.34,0.0,0.17,0.0,0.0,0.0,0.0,0.0,0.15,0.3,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.34,0.0,0.0,0.7,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.3,0.0,0.34,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.3,0.0,0.0],[0.0,0.21,0.0,0.0,0.25,0.0,0.0,0.13,0.0,0.0,0.0,0.0,0.0,0.12,0.14,0.23,0.22,0.0,0.0,0.0,0.0,0.0,0.0,0.24,0.0,0.25,0.1,0.2,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.35,0.0,0.0,0.0,0.0,0.12,0.0,0.0,0.0,0.0,0.2,0.1,0.0,0.0,0.12,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.12,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.21,0.0,0.6],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.07,0.0,0.0,0.0,0.0,0.0,0.07,0.14,0.25,0.21,0.0,0.0,0.0,0.0,0.14,0.0,0.17,0.0,0.2,0.05,0.0,0.2,0.0,0.0,0.16,0.0,0.08,0.15,0.28,0.0,0.0,0.0,0.0,0.0,0.0,0.13,0.0,0.0,0.0,0.13,0.0,0.0,0.25,0.0,0.0,0.1,0.0,0.0,0.24,0.0,0.3,0.0,0.21,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.2,0.0,0.0,0.0,0.42,0.0,0.0],[0.0,0.0,0.0,0.0,0.0,0.09,0.0,0.0,0.12,0.0,0.0,0.2,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.07,0.22,0.09,0.0,0.0,0.0,0.0,0.0,0.1,0.09,0.0,0.17,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.14,0.0,0.2,0.0,0.11,0.0,0.15,0.0,0.2,0.0,0.0,0.2,0.13,0.11,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.1,0.0,0.0,0.0,0.06,0.14],[0.0,0.0,0.0,0.0,0.0,0.12,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.11,0.0,0.0,0.1,0.0,0.11,0.14,0.0,0.0,0.04,0.1,0.0,0.09,0.0,0.0,0.0,0.05,0.0,0.0,0.2,0.0,0.0,0.15,0.0,0.0,0.0,0.22,0.0,0.07,0.0,0.0,0.0,0.0,0.11,0.0,0.0,0.0,0.0,0.15,0.0,0.0,0.0,0.08,0.0,0.0,0.21,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.29,0.0,0.0,0.0,0.04,0.0,0.0,0.0,0.0]],"plantDaily":[14.34,13.16,17.91,20.93,27.51,20.81,13.72,20.62,13.89,16.94,22.38,14.79,22.96,22.86,22.27,17.66,19.76,20.67,21.97,24.5,22.39,16.21,20.14,24.57,14.14,24.12,18.68,25.82,28.38,24.42,23.58,18.89,23.12,21.23,28.82,25.03,18.94,26.15,27.86,25.79,22.58,30.21,22.9,28.38,21.47,28.41,22.31,23.37,24.33,24.32,22.89,20.92,14.82,26.83,19.18,25.01,26.03,26.39,23.18,26.72,19.33,19.97,22.47,28.32,22.88,18.4,12.66,15.36,17.34,25.26,17.66,19.44,15.35,23.58,17.14,23.91]};

const C = {
  bg: "#F1F3F1", panel: "#FFFFFF", ink: "#1C2430", sub: "#5B6672", line: "#D8DDD9",
  actual: "#1C6E5C", target: "#9AA5A0", pred: "#B8860B",
  green: "#2F7A4D", amber: "#E09A12", red: "#B5432A", gold: "#B8860B", grey: "#9AA5A0",
};
const ISSUE_COLOR = { MANPOWER_SHORT: C.red, PLAN_CHANGE: "#C77A2E", MACHINE_BREAKDOWN: "#8A5A9E", RM_SHORTAGE: "#3E6FA3", POWER_FAILURE: "#B8860B", OTHER: "#7A828A", GAS_SUPPLY: "#5C8A5C", MAINTENANCE: "#6B7C8C", EXTERNAL_VISIT: "#9AA5A0", PACKING_ISSUE: "#A3743E" };
const ISSUE_NAME = { MANPOWER_SHORT: "Manpower short", PLAN_CHANGE: "Plan changed", MACHINE_BREAKDOWN: "Machine breakdown", RM_SHORTAGE: "Raw material short", POWER_FAILURE: "Power failure", GAS_SUPPLY: "Gas supply", MAINTENANCE: "Maintenance", EXTERNAL_VISIT: "Visit / audit", PACKING_ISSUE: "Packing issue", OTHER: "Other" };
const fmtT = (v) => (v == null ? "—" : `${v.toFixed ? v.toFixed(1) : v} t`);

function Tag({ children, color }) {
  return <span style={{ background: color + "1C", color, border: `1px solid ${color}66`, padding: "2px 8px", borderRadius: 3, fontSize: 11, fontWeight: 700, letterSpacing: 0.4, whiteSpace: "nowrap" }}>{children}</span>;
}
function KPI({ label, value, unit, note }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.ink}`, padding: "14px 16px", flex: "1 1 140px", minWidth: 130 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.2, color: C.sub, fontWeight: 700 }}>{label}</div>
      <div style={{ fontFamily: "'Archivo', sans-serif", fontSize: 30, fontWeight: 700, color: C.ink, lineHeight: 1.15, marginTop: 4 }}>
        {value}<span style={{ fontSize: 15, fontWeight: 600, color: C.sub, marginLeft: 4 }}>{unit}</span>
      </div>
      {note && <div style={{ fontSize: 11, color: C.sub, marginTop: 2 }}>{note}</div>}
    </div>
  );
}
function Section({ kicker, title, children, right }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, padding: "18px 18px 12px", marginTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.4, color: C.gold, fontWeight: 700 }}>{kicker}</div>
          <div style={{ fontFamily: "'Archivo', sans-serif", fontSize: 19, fontWeight: 700, color: C.ink }}>{title}</div>
        </div>
        {right}
      </div>
      <div style={{ marginTop: 10 }}>{children}</div>
    </div>
  );
}
function TipBox({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{ background: C.ink, color: "#fff", padding: "8px 10px", fontSize: 12, borderRadius: 3 }}>
      <div style={{ fontWeight: 700, marginBottom: 3 }}>{label}</div>
      {payload.filter((p) => p.value != null).map((p) => (
        <div key={p.name} style={{ color: p.color }}>{p.name}: {Number(p.value).toFixed(2)} t</div>
      ))}
    </div>
  );
}

/* ---------------- DASHBOARD VIEW ---------------- */
function DashboardView() {
  const [skuIdx, setSkuIdx] = useState(0);
  const k = DATA.kpi;
  const sku = DATA.skus[skuIdx];
  const totalLost = DATA.issues.reduce((s, i) => s + i.lost, 0);
  const testDays = DATA.daily.filter((d) => d.pred != null);
  const testMAE = testDays.length ? testDays.reduce((s, d) => s + Math.abs(d.pred - d.actual), 0) / testDays.length : 0;

  return (
    <>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <KPI label="Total produced" value={k.totalTons} unit="t" note={`${k.workDays} working days`} />
        <KPI label="Avg per day" value={k.avgDaily} unit="t" note="plant total" />
        <KPI label="SKUs tracked" value={k.skus} unit="" note="15+ producing days" />
        <KPI label="Lost vs plan" value={totalLost.toFixed(0)} unit="t" note="on days with a logged issue" />
        <KPI label="Forecast error" value={testMAE.toFixed(1)} unit="t/day" note="plant total, 12-day test" />
      </div>

      <Section kicker="Plant level" title="Actual vs plan, with model forecast on the 12-day test window"
        right={<div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Tag color={C.actual}>Actual</Tag><Tag color={C.sub}>Plan (target)</Tag><Tag color={C.pred}>Model expected</Tag>
        </div>}>
        <ResponsiveContainer width="100%" height={290}>
          <ComposedChart data={DATA.daily} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke={C.line} vertical={false} />
            <XAxis dataKey="d" tick={{ fontSize: 10, fill: C.sub }} interval={5} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: C.sub }} tickLine={false} axisLine={false} />
            <Tooltip content={<TipBox />} />
            <Area dataKey="target" name="Plan" stroke="none" fill={C.sub} fillOpacity={0.13} />
            <Line dataKey="actual" name="Actual" stroke={C.actual} strokeWidth={2.2} dot={false} />
            <Line dataKey="pred" name="Model expected" stroke={C.pred} strokeWidth={2.2} strokeDasharray="6 3" dot={{ r: 2.5, fill: C.pred }} connectNulls={false} />
          </ComposedChart>
        </ResponsiveContainer>
        <div style={{ fontSize: 12, color: C.sub, paddingBottom: 6 }}>
          Grey band = planned. Green = delivered. Gold dashed = model expectation on the held-out test window (4–17 Jul).
        </div>
      </Section>

      <Section kicker="Root causes" title={`What the shortfalls cost — ${totalLost.toFixed(0)} t lost vs plan in 3 months`}>
        <ResponsiveContainer width="100%" height={Math.max(200, DATA.issues.length * 34)}>
          <BarChart data={DATA.issues} layout="vertical" margin={{ top: 0, right: 60, left: 10, bottom: 0 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="label" width={150} tick={{ fontSize: 11.5, fill: C.ink }} tickFormatter={(v) => ISSUE_NAME[v] || v} tickLine={false} axisLine={false} />
            <Tooltip formatter={(v, n, p) => [`${v} t lost · ${p.payload.n} occurrences`, ISSUE_NAME[p.payload.label]]} />
            <Bar dataKey="lost" radius={[0, 3, 3, 0]} label={{ position: "right", formatter: (v) => `${v} t`, fontSize: 11.5, fill: C.ink, fontWeight: 700 }}>
              {DATA.issues.map((e) => <Cell key={e.label} fill={ISSUE_COLOR[e.label] || C.sub} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ fontSize: 12, color: C.sub, paddingBottom: 6 }}>
          Lost tons = planned minus achieved on days where that issue was logged. Manpower shortage is the #1 cost.
        </div>
      </Section>

      <Section kicker="SKU drill-down" title="Model check and worst days per product"
        right={
          <select value={skuIdx} onChange={(e) => setSkuIdx(+e.target.value)}
            style={{ fontFamily: "inherit", fontSize: 13, fontWeight: 600, padding: "7px 10px", border: `1.5px solid ${C.ink}`, background: "#fff", color: C.ink, borderRadius: 3, maxWidth: 240 }}>
            {DATA.skus.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}
          </select>
        }>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
          <Tag color={C.ink}>{sku.total} t total</Tag>
          <Tag color={C.ink}>{sku.days} producing days</Tag>
          <Tag color={C.green}>avg {sku.avg} t/run</Tag>
          <Tag color={C.pred}>best day {sku.max} t</Tag>
        </div>
        <ResponsiveContainer width="100%" height={210}>
          <ComposedChart data={sku.test} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke={C.line} vertical={false} />
            <XAxis dataKey="d" tick={{ fontSize: 10.5, fill: C.sub }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: C.sub }} tickLine={false} axisLine={false} />
            <Tooltip content={<TipBox />} />
            <Bar dataKey="actual" name="Actual" fill={C.actual} fillOpacity={0.85} radius={[2, 2, 0, 0]} maxBarSize={26} />
            <Line dataKey="pred" name="Model expected" stroke={C.pred} strokeWidth={2.2} strokeDasharray="6 3" dot={{ r: 3, fill: C.pred }} />
          </ComposedChart>
        </ResponsiveContainer>
        <div style={{ fontSize: 12, color: C.sub, margin: "2px 0 12px" }}>12-day test window: bars = actual, dashed = model expectation.</div>

        <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, color: C.sub, fontWeight: 700, marginBottom: 6 }}>Worst shortfall days (planned but under 70% delivered)</div>
        {sku.worst.length === 0 ? (
          <div style={{ fontSize: 13, color: C.green, fontWeight: 600, paddingBottom: 8 }}>No major shortfall days — plan and delivery stayed close.</div>
        ) : (
          <div style={{ overflowX: "auto", paddingBottom: 8 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13 }}>
              <thead>
                <tr style={{ textAlign: "left", color: C.sub, fontSize: 11.5, textTransform: "uppercase", letterSpacing: 0.8 }}>
                  {["Day", "Planned", "Delivered", "Shortfall", "Logged cause"].map((h) => (
                    <th key={h} style={{ padding: "6px 8px", borderBottom: `2px solid ${C.ink}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sku.worst.map((w) => (
                  <tr key={w.d}>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 600 }}>{w.d}</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{fmtT(w.plan)}</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{fmtT(w.got)}</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, color: C.red, fontWeight: 700 }}>−{(w.plan - w.got).toFixed(1)} t</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}><Tag color={ISSUE_COLOR[w.why] || C.sub}>{ISSUE_NAME[w.why] || w.why}</Tag></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      <Section kicker="Model bake-off" title="Six approaches tested on the same 12 unseen days">
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={[...DATA.models].sort((a, b) => b.mae - a.mae)} layout="vertical" margin={{ top: 0, right: 70, left: 10, bottom: 0 }}>
            <XAxis type="number" hide domain={[0, 0.5]} />
            <YAxis type="category" dataKey="name" width={125} tick={{ fontSize: 12, fill: C.ink }} tickLine={false} axisLine={false} />
            <Tooltip formatter={(v) => [`${v} t avg error per SKU per day`, "MAE"]} />
            <Bar dataKey="mae" radius={[0, 3, 3, 0]} label={{ position: "right", formatter: (v) => `${v}`, fontSize: 11.5, fill: C.ink, fontWeight: 700 }}>
              {[...DATA.models].sort((a, b) => b.mae - a.mae).map((m) => (
                <Cell key={m.name} fill={m.name === "Schedule-aware" ? C.green : "#AEB8B2"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ fontSize: 12, color: C.sub, paddingBottom: 6 }}>
          Lower = better. Winner: <b>if the SKU is on the plan, expect its recent running average; otherwise zero.</b> Re-test ML models after 6+ months of data.
        </div>
      </Section>
    </>
  );
}

/* ---------------- PLAN CHECKER VIEW ---------------- */
function skuStats(i) {
  const v = P.matrix[i].filter((x) => x > 0).sort((a, b) => a - b);
  if (!v.length) return null;
  const q = (p) => v[Math.min(v.length - 1, Math.floor(p * v.length))];
  return { n: v.length, med: q(0.5), p80: q(0.8), max: v[v.length - 1], avg: v.reduce((s, x) => s + x, 0) / v.length, vec: P.matrix[i] };
}
function verdictFor(qty, st) {
  const hitRate = st.vec.filter((x) => x > 0 && x >= qty).length / st.n;
  if (qty <= st.med) return { tag: "EASY", color: C.green, msg: `done on ${Math.round(hitRate * 100)}% of its producing days`, hitRate };
  if (qty <= st.p80) return { tag: "NORMAL", color: C.green, msg: `achieved ${Math.round(hitRate * 100)}% of producing days`, hitRate };
  if (qty <= st.max) return { tag: "STRETCH", color: C.amber, msg: `only ${Math.round(hitRate * 100)}% of days reached this (best ever ${st.max.toFixed(1)} t)`, hitRate };
  return { tag: "NEVER DONE", color: C.red, msg: `above the best ever recorded (${st.max.toFixed(1)} t)`, hitRate: 0 };
}
function normTxt(s) {
  return s.replace(/[\u2018\u2019\u02BC]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
}
function matchSku(text) {
  const t = normTxt(text);
  if (!t) return { sku: null, quality: "none" };
  const norm = P.skus.map((s) => normTxt(s));
  let i = norm.indexOf(t);
  if (i >= 0) return { sku: P.skus[i], quality: "exact" };
  let cand = P.skus.filter((s, j) => norm[j].startsWith(t) || t.startsWith(norm[j]));
  if (cand.length === 1) return { sku: cand[0], quality: "good" };
  cand = P.skus.filter((s, j) => norm[j].includes(t) || t.includes(norm[j]));
  if (cand.length >= 1) return { sku: cand.sort((a, b) => a.length - b.length)[0], quality: cand.length === 1 ? "good" : "fuzzy" };
  const words = t.split(" ").filter((w) => w.length > 2);
  let best = null, bestScore = 0;
  P.skus.forEach((s, j) => {
    const sw = norm[j].split(" ");
    const score = words.filter((w) => sw.some((x) => x.includes(w) || w.includes(x))).length / Math.max(words.length, 1);
    if (score > bestScore) { bestScore = score; best = s; }
  });
  if (bestScore >= 0.99) return { sku: best, quality: "good" };
  if (bestScore >= 0.5) return { sku: best, quality: "fuzzy" };
  return { sku: null, quality: "none", suggest: bestScore > 0 ? best : null };
}

function PlannerView() {
  const [plan, setPlan] = useState([{ sku: "Roasted Channa", qty: 5 }]);
  const [pick, setPick] = useState(P.skus[1]);
  const [qty, setQty] = useState("1");
  const [unit, setUnit] = useState("kg");
  const [bulk, setBulk] = useState("");
  const [review, setReview] = useState(null);

  const toTons = (v) => (unit === "kg" ? v / 1000 : v);
  const showQty = (t) => (unit === "kg" ? `${Math.round(t * 1000)} kg` : `${Number(t).toFixed(1)} t`);

  const stats = useMemo(() => P.skus.map((_, i) => skuStats(i)), []);
  const idxOf = (name) => P.skus.indexOf(name);
  const rows = plan.map((p) => ({ ...p, st: stats[idxOf(p.sku)], v: verdictFor(p.qty, stats[idxOf(p.sku)]) }));

  const combo = useMemo(() => {
    if (plan.length < 2) return null;
    const ids = plan.map((p) => idxOf(p.sku));
    const days = [];
    for (let d = 0; d < P.dates.length; d++) {
      if (ids.every((i) => P.matrix[i][d] > 0)) days.push({ d, sum: ids.reduce((s, i) => s + P.matrix[i][d], 0) });
    }
    const askSum = plan.reduce((s, p) => s + Number(p.qty), 0);
    return { days, askSum, meets: days.filter((x) => x.sum >= askSum).length };
  }, [plan]);

  const totalAsk = plan.reduce((s, p) => s + Number(p.qty || 0), 0);
  const plantSorted = [...P.plantDaily].sort((a, b) => a - b);
  const plantMed = plantSorted[Math.floor(plantSorted.length / 2)];
  const plantMax = plantSorted[plantSorted.length - 1];

  const addSku = () => {
    const q = toTons(parseFloat(qty));
    if (!q || q <= 0 || plan.some((p) => p.sku === pick)) return;
    setPlan([...plan, { sku: pick, qty: q }]);
  };

  const parseBulk = () => {
    const lines = bulk.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const items = lines.map((line) => {
      const m = line.match(/(-?\d+(?:\.\d+)?)\s*(kg|t|ton|tons)?\s*$/i);
      if (!m) return { input: line, sku: null, quality: "none", qtyT: null };
      let q = parseFloat(m[1]);
      const u = m[2] ? m[2].toLowerCase() : null;
      let qtyT = u === "kg" ? q / 1000 : u ? q : toTons(q);
      const res = matchSku(line.slice(0, m.index).replace(/[\t]+/g, " "));
      return { input: line, sku: res.sku, quality: res.quality, suggest: res.suggest, qtyT };
    });
    setReview(items);
  };

  const confirmBulk = () => {
    const next = [...plan];
    review.forEach((r) => {
      if (r.sku && r.qtyT > 0 && !next.some((p) => p.sku === r.sku)) next.push({ sku: r.sku, qty: r.qtyT });
    });
    setPlan(next);
    setReview(null);
    setBulk("");
  };

  const histo = (st, askQty) => {
    const v = st.vec.filter((x) => x > 0);
    const binW = st.max > 6 ? 1 : 0.5;
    const bins = {};
    v.forEach((x) => { const b = Math.floor(x / binW) * binW; bins[b] = (bins[b] || 0) + 1; });
    return Object.keys(bins).map(Number).sort((a, b) => a - b).map((b) => ({ range: `${b}–${(b + binW).toFixed(1)}`, n: bins[b], hit: askQty >= b && askQty < b + binW }));
  };

  return (
    <>
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, padding: 16, marginTop: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.3, color: C.gold, fontWeight: 700 }}>Add one SKU</div>
          <div style={{ display: "flex", gap: 0, border: `1.5px solid ${C.ink}`, borderRadius: 3, overflow: "hidden" }}>
            {["kg", "t"].map((u) => (
              <button key={u} onClick={() => setUnit(u)}
                style={{ fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, padding: "6px 16px", cursor: "pointer", border: "none",
                  background: unit === u ? C.ink : "#fff", color: unit === u ? "#fff" : C.ink }}>
                {u === "kg" ? "kg" : "tons"}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <select value={pick} onChange={(e) => setPick(e.target.value)}
            style={{ fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, padding: "9px 10px", border: `1.5px solid ${C.ink}`, borderRadius: 3, background: "#fff", color: C.ink, flex: "1 1 220px", maxWidth: 300 }}>
            {P.skus.map((s) => <option key={s} value={s} disabled={plan.some((p) => p.sku === s)}>{s}</option>)}
          </select>
          <input type="number" min="0" step={unit === "kg" ? 50 : 0.1} value={qty} onChange={(e) => setQty(e.target.value)}
            style={{ fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, padding: "9px 10px", border: `1.5px solid ${C.ink}`, borderRadius: 3, width: 100 }} />
          <span style={{ fontSize: 13, color: C.sub, fontWeight: 600 }}>{unit === "kg" ? "kg" : "tons"}</span>
          <button onClick={addSku}
            style={{ fontFamily: "inherit", fontSize: 13.5, fontWeight: 700, padding: "9px 18px", background: C.ink, color: "#fff", border: "none", borderRadius: 3, cursor: "pointer" }}>
            Add to plan
          </button>
        </div>

        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.3, color: C.gold, fontWeight: 700, margin: "16px 0 8px" }}>
          Or paste the whole plan at once <span style={{ color: C.sub, textTransform: "none", letterSpacing: 0, fontWeight: 600 }}>— amounts read as {unit === "kg" ? "kg" : "tons"}, tabs from Excel are fine</span>
        </div>
        <textarea value={bulk} onChange={(e) => setBulk(e.target.value)} rows={5}
          placeholder={unit === "kg" ? "One per line — name then kg. Example:\nLet's Try Sattu\t2000\nRoasted Channa\t7000\nKerla Garlic Mixture\t3000" : "One per line — name then tons. Example:\nLet's Try Sattu 2\nRoasted Channa 7\nKerla Garlic Mixture 3"}
          style={{ fontFamily: "inherit", fontSize: 13.5, padding: "9px 10px", border: `1.5px solid ${C.ink}`, borderRadius: 3, width: "100%", boxSizing: "border-box", resize: "vertical" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
          <button onClick={parseBulk}
            style={{ fontFamily: "inherit", fontSize: 13.5, fontWeight: 700, padding: "9px 18px", background: C.gold, color: "#fff", border: "none", borderRadius: 3, cursor: "pointer" }}>
            Check names & amounts
          </button>
          {plan.length > 0 && (
            <button onClick={() => { setPlan([]); setReview(null); }}
              style={{ fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, padding: "8px 14px", background: "none", border: `1px solid ${C.line}`, color: C.sub, borderRadius: 3, cursor: "pointer" }}>
              Clear plan
            </button>
          )}
        </div>

        {review && (
          <div style={{ marginTop: 12, border: `1.5px solid ${C.ink}`, borderRadius: 3 }}>
            <div style={{ background: C.ink, color: "#fff", padding: "8px 12px", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>
              REVIEW BEFORE ADDING — fix any wrong match with the dropdown
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12.5, minWidth: 560 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: C.sub, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8 }}>
                    {["What you typed", "Matched SKU", "Amount", "Status"].map((h) => (
                      <th key={h} style={{ padding: "6px 10px", borderBottom: `1px solid ${C.line}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {review.map((r, i) => (
                    <tr key={i} style={{ background: r.sku ? "transparent" : C.red + "10" }}>
                      <td style={{ padding: "7px 10px", borderBottom: `1px solid ${C.line}`, color: C.sub, maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.input}</td>
                      <td style={{ padding: "7px 10px", borderBottom: `1px solid ${C.line}` }}>
                        <select value={r.sku || ""} onChange={(e) => setReview(review.map((x, j) => j === i ? { ...x, sku: e.target.value || null, quality: e.target.value ? "manual" : "none" } : x))}
                          style={{ fontFamily: "inherit", fontSize: 12.5, fontWeight: 600, padding: "5px 8px", border: `1.5px solid ${r.sku ? C.line : C.red}`, borderRadius: 3, background: "#fff", color: C.ink, maxWidth: 230 }}>
                          <option value="">— skip this line —</option>
                          {P.skus.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: "7px 10px", borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{r.qtyT != null ? showQty(r.qtyT) : "—"}</td>
                      <td style={{ padding: "7px 10px", borderBottom: `1px solid ${C.line}` }}>
                        {r.quality === "exact" || r.quality === "good" ? <Tag color={C.green}>OK</Tag>
                          : r.quality === "manual" ? <Tag color={C.green}>FIXED</Tag>
                          : r.quality === "fuzzy" ? <Tag color={C.amber}>CHECK MATCH</Tag>
                          : <Tag color={C.red}>NOT FOUND{r.suggest ? ` — did you mean ${r.suggest}?` : ""}</Tag>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: "flex", gap: 10, padding: "10px 12px", alignItems: "center", flexWrap: "wrap" }}>
              <button onClick={confirmBulk}
                style={{ fontFamily: "inherit", fontSize: 13.5, fontWeight: 700, padding: "9px 18px", background: C.green, color: "#fff", border: "none", borderRadius: 3, cursor: "pointer" }}>
                Add {review.filter((r) => r.sku && r.qtyT > 0).length} SKUs to plan
              </button>
              <button onClick={() => setReview(null)}
                style={{ fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, padding: "8px 14px", background: "none", border: `1px solid ${C.line}`, color: C.sub, borderRadius: 3, cursor: "pointer" }}>
                Cancel
              </button>
              <span style={{ fontSize: 12, color: C.sub }}>
                {review.filter((r) => !r.sku).length > 0 && `${review.filter((r) => !r.sku).length} line(s) not matched — pick from dropdown or they'll be skipped. Note: SFG items (e.g. Chana Dal) are not in this list.`}
              </span>
            </div>
          </div>
        )}
      </div>

      {rows.map((r) => (
        <div key={r.sku} style={{ background: C.panel, border: `1px solid ${C.line}`, borderLeft: `4px solid ${r.v.color}`, padding: "14px 16px", marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div>
              <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: 17, fontWeight: 700 }}>{r.sku}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.sub, marginLeft: 10 }}>{showQty(Number(r.qty))}</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {[
                { lab: "Safe", val: r.st.med, tip: "median" },
                { lab: "Push", val: r.st.p80, tip: "usual-high" },
                { lab: "Max", val: r.st.max, tip: "best ever" },
              ].map((b) => (
                <button key={b.lab} onClick={() => setPlan(plan.map((p) => p.sku === r.sku ? { ...p, qty: Number(b.val.toFixed(1)) } : p))}
                  title={`Set target to ${b.tip}: ${b.val.toFixed(1)} t`}
                  style={{ fontFamily: "inherit", fontSize: 11.5, fontWeight: 700, padding: "5px 10px", cursor: "pointer", borderRadius: 3,
                    background: Math.abs(Number(r.qty) - b.val) < 0.05 ? C.ink : "#fff",
                    color: Math.abs(Number(r.qty) - b.val) < 0.05 ? "#fff" : C.ink, border: `1.5px solid ${C.ink}` }}>
                  {b.lab} {unit === "kg" ? Math.round(b.val * 1000) : b.val.toFixed(1)}
                </button>
              ))}
              <input type="number" min="0" step={unit === "kg" ? 50 : 0.1}
                value={unit === "kg" ? Math.round(Number(r.qty) * 1000) : r.qty}
                onChange={(e) => setPlan(plan.map((p) => p.sku === r.sku ? { ...p, qty: unit === "kg" ? Number(e.target.value) / 1000 : e.target.value } : p))}
                style={{ fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, padding: "5px 6px", border: `1.5px solid ${C.line}`, borderRadius: 3, width: 62 }} />
              <Tag color={r.v.color}>{r.v.tag}</Tag>
              <button onClick={() => setPlan(plan.filter((p) => p.sku !== r.sku))}
                style={{ fontFamily: "inherit", fontSize: 12, fontWeight: 700, background: "none", border: `1px solid ${C.line}`, color: C.sub, borderRadius: 3, padding: "4px 10px", cursor: "pointer" }}>
                Remove
              </button>
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: C.sub, marginTop: 4 }}>
            {r.v.msg} · median {r.st.med.toFixed(1)} t · usual-high {r.st.p80.toFixed(1)} t · best {r.st.max.toFixed(1)} t · {r.st.n} producing days
          </div>
          <ResponsiveContainer width="100%" height={90}>
            <BarChart data={histo(r.st, Number(r.qty))} margin={{ top: 8, right: 6, left: -30, bottom: 0 }}>
              <XAxis dataKey="range" tick={{ fontSize: 9.5, fill: C.sub }} tickLine={false} interval={0} />
              <YAxis tick={{ fontSize: 10, fill: C.sub }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip formatter={(v) => [`${v} days`, "produced in this range"]} />
              <Bar dataKey="n" radius={[2, 2, 0, 0]}>
                {histo(r.st, Number(r.qty)).map((b, i) => <Cell key={i} fill={b.hit ? r.v.color : "#C6CFC9"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ fontSize: 11, color: C.sub }}>How often each output level happened (colored bar = your ask).</div>
        </div>
      ))}

      <div style={{ background: C.ink, color: "#F4F6F4", padding: "16px 18px", marginTop: 14 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.4, color: "#C9B27A", fontWeight: 700 }}>Combination check</div>
        {plan.length < 2 ? (
          <div style={{ fontSize: 13.5, marginTop: 6, color: "#B9C2BE" }}>Add two or more SKUs to check whether the combination has been delivered together on one day.</div>
        ) : (
          <>
            <div style={{ fontFamily: "'Archivo', sans-serif", fontSize: 19, fontWeight: 700, marginTop: 5 }}>
              {plan.length} SKUs · {combo.askSum.toFixed(1)} t asked together
            </div>
            <div style={{ fontSize: 13.5, marginTop: 6, lineHeight: 1.55 }}>
              {combo.days.length === 0 ? (
                <>These SKUs have <b style={{ color: "#E8A97A" }}>never all run on the same day</b> in your history. Not impossible — but the data can't confirm it. Check line/karigar clashes manually.</>
              ) : (
                <>
                  All ran together on <b>{combo.days.length} days</b>. On {combo.meets} of those ({Math.round((100 * combo.meets) / combo.days.length)}%), combined output reached your {combo.askSum.toFixed(1)} t.{" "}
                  {combo.meets / combo.days.length >= 0.5
                    ? <b style={{ color: "#8FD3A8" }}>Combination looks realistic.</b>
                    : combo.meets > 0
                      ? <b style={{ color: "#E8C97A" }}>Possible but ambitious — happened, though not often.</b>
                      : <b style={{ color: "#E8A97A" }}>Together they never reached this total. Reduce one SKU or split across days.</b>}
                </>
              )}
            </div>
            <div style={{ fontSize: 12, color: "#B9C2BE", marginTop: 8 }}>
              Plant reality: your ask is {totalAsk.toFixed(1)} t of a day. Plant median {plantMed.toFixed(1)} t/day, best ever {plantMax.toFixed(1)} t — other SKUs also need capacity the same day.
            </div>
          </>
        )}
      </div>

      {plan.length >= 1 && (
        <Section kicker="Target planner" title="Your targets vs what history supports">
          <div style={{ overflowX: "auto", paddingBottom: 6 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12.5, minWidth: 620 }}>
              <thead>
                <tr style={{ textAlign: "left", color: C.sub, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8 }}>
                  {["SKU", "Your target", "Typical run", "Safe (median)", "Push (usual-high)", "Max ever", "Chance of hitting", "Verdict"].map((h) => (
                    <th key={h} style={{ padding: "6px 8px", borderBottom: `2px solid ${C.ink}`, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.sku}>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{r.sku}</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700, color: r.v.color }}>{showQty(Number(r.qty))}</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{r.st.avg.toFixed(1)} t</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{r.st.med.toFixed(1)} t</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{r.st.p80.toFixed(1)} t</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{r.st.max.toFixed(1)} t</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{Math.round(r.v.hitRate * 100)}%</td>
                    <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}><Tag color={r.v.color}>{r.v.tag}</Tag></td>
                  </tr>
                ))}
                <tr>
                  <td style={{ padding: "8px", fontWeight: 800, fontFamily: "'Archivo', sans-serif" }}>Total</td>
                  <td style={{ padding: "8px", fontWeight: 800, fontFamily: "'Archivo', sans-serif" }}>{totalAsk.toFixed(1)} t</td>
                  <td colSpan={6} style={{ padding: "8px", fontSize: 12, color: C.sub }}>
                    Plant median {plantMed.toFixed(1)} t/day · best ever {plantMax.toFixed(1)} t — leave room for the other SKUs running that day.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12, color: C.sub, paddingBottom: 4 }}>
            Chance of hitting = share of this SKU's producing days where output reached your target. Use the Safe / Push / Max buttons above to snap targets to these levels.
          </div>
        </Section>
      )}

      {plan.length >= 2 && (() => {
        const ids = plan.map((p) => idxOf(p.sku));
        const pairs = [];
        for (let a = 0; a < ids.length; a++) {
          for (let b = 0; b < ids.length; b++) {
            if (a === b) continue;
            const A = ids[a], B = ids[b];
            const co = [];
            for (let d = 0; d < P.dates.length; d++) {
              if (P.matrix[A][d] > 0 && P.matrix[B][d] > 0) co.push(d);
            }
            if (co.length < 6) { pairs.push({ A: plan[a].sku, B: plan[b].sku, n: co.length, few: true }); continue; }
            const aVals = co.map((d) => P.matrix[A][d]).sort((x, y) => x - y);
            const aMed = aVals[Math.floor(aVals.length / 2)];
            const lowD = co.filter((d) => P.matrix[A][d] < aMed);
            const highD = co.filter((d) => P.matrix[A][d] >= aMed);
            const avg = (ds, i) => ds.length ? ds.reduce((s, d) => s + P.matrix[i][d], 0) / ds.length : 0;
            const bLow = avg(lowD, B), bHigh = avg(highD, B);
            pairs.push({ A: plan[a].sku, B: plan[b].sku, n: co.length, aMed, bLow, bHigh, delta: bHigh - bLow, few: false });
          }
        }
        const strong = pairs.filter((p) => !p.few && Math.abs(p.delta) >= 0.15).sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta));
        return (
          <Section kicker="Trade-off analysis" title="Does pushing one SKU's target squeeze another?">
            <div style={{ overflowX: "auto", paddingBottom: 6 }}>
              <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12.5, minWidth: 640 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: C.sub, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8 }}>
                    {["When this runs HIGH…", "…this SKU typically does", "On its low days", "On its high days", "Effect", "Shared days"].map((h) => (
                      <th key={h} style={{ padding: "6px 8px", borderBottom: `2px solid ${C.ink}`, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pairs.map((p, i) => (
                    <tr key={i}>
                      <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{p.A}{!p.few && <span style={{ color: C.sub, fontWeight: 400 }}> (≥{p.aMed.toFixed(1)} t)</span>}</td>
                      <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 600 }}>{p.B}</td>
                      {p.few ? (
                        <td colSpan={4} style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, color: C.sub }}>
                          Only {p.n} shared days — not enough history to judge this pair.
                        </td>
                      ) : (
                        <>
                          <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{p.bLow.toFixed(2)} t</td>
                          <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{p.bHigh.toFixed(2)} t</td>
                          <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700, color: p.delta <= -0.15 ? C.red : p.delta >= 0.15 ? C.green : C.sub }}>
                            {p.delta <= -0.15 ? `▼ drops ${Math.abs(p.delta).toFixed(2)} t` : p.delta >= 0.15 ? `▲ rises ${p.delta.toFixed(2)} t` : "— no clear effect"}
                          </td>
                          <td style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}`, color: C.sub }}>{p.n}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize: 12, color: C.sub, paddingBottom: 4, lineHeight: 1.5 }}>
              Reading it: each row compares SKU B's average output on days SKU A ran below vs above its own median (shared producing days only).
              {strong.length > 0
                ? <> Biggest interaction in your plan: <b>{strong[0].A}</b> high → <b>{strong[0].B}</b> {strong[0].delta < 0 ? "drops" : "rises"} ~{Math.abs(strong[0].delta).toFixed(1)} t. A red ▼ means they likely compete for the same line, karigar or hours — pushing one target should lower the other's.</>
                : <> No strong interactions detected for this combination — these SKUs don't appear to squeeze each other, so targets can be set independently.</>}
              {" "}Caution: this is correlation from {"<"}3 months of data, not proof — confirm big trade-offs with the floor team.
            </div>
          </Section>
        );
      })()}

      <div style={{ fontSize: 11.5, color: C.sub, marginTop: 14, lineHeight: 1.5 }}>
        Honest limits: verdicts reflect the last 3 months only — what the floor <i>has done</i>, not the true machine limit. Use alongside floor knowledge, not instead of it.
      </div>
    </>
  );
}

/* ---------------- SHELL ---------------- */
export default function App() {
  const [tab, setTab] = useState("plan");
  const tabs = [
    { id: "plan", label: "Plan checker" },
    { id: "dash", label: "Performance dashboard" },
  ];
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: C.bg, minHeight: "100vh", color: C.ink, paddingBottom: 40 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Inter:wght@400;600;700&display=swap');
        input:focus, select:focus, button:focus, textarea:focus { outline: 2px solid ${C.gold}; outline-offset: 1px; }`}</style>

      <div style={{ background: C.ink, color: "#F4F6F4", padding: "20px 22px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 2.2, textTransform: "uppercase", color: "#C9B27A", fontWeight: 700 }}>Production intelligence · Let's Try</div>
          <div style={{ fontFamily: "'Archivo', sans-serif", fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 800, marginTop: 3 }}>
            {tab === "plan" ? "Is tomorrow's plan realistic? Ask the history." : "Daily output vs plan — 21 Apr–17 Jul 2026"}
          </div>
          <div style={{ fontSize: 13, color: "#B9C2BE", margin: "5px 0 14px" }}>
            76 working days · Mon–Sat · all figures in tons · verdicts come from delivered output, not targets
          </div>
          <div style={{ display: "flex", gap: 2 }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{
                  fontFamily: "inherit", fontSize: 13.5, fontWeight: 700, padding: "10px 18px", cursor: "pointer",
                  background: tab === t.id ? C.bg : "transparent", color: tab === t.id ? C.ink : "#B9C2BE",
                  border: "none", borderRadius: "4px 4px 0 0",
                }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 14px 0" }}>
        {tab === "plan" ? <PlannerView /> : <DashboardView />}
      </div>
    </div>
  );
}