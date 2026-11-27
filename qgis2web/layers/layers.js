var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Turin_Province_1 = new ol.format.GeoJSON();
var features_Turin_Province_1 = format_Turin_Province_1.readFeatures(json_Turin_Province_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Turin_Province_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Turin_Province_1.addFeatures(features_Turin_Province_1);
var lyr_Turin_Province_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Turin_Province_1, 
                style: style_Turin_Province_1,
                popuplayertitle: 'Turin_Province',
                interactive: false,
                title: '<img src="styles/legend/Turin_Province_1.png" /> Turin_Province'
            });
var format_Turin_municipalities_pop_2 = new ol.format.GeoJSON();
var features_Turin_municipalities_pop_2 = format_Turin_municipalities_pop_2.readFeatures(json_Turin_municipalities_pop_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Turin_municipalities_pop_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Turin_municipalities_pop_2.addFeatures(features_Turin_municipalities_pop_2);
var lyr_Turin_municipalities_pop_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Turin_municipalities_pop_2, 
                style: style_Turin_municipalities_pop_2,
                popuplayertitle: 'Turin_municipalities_pop',
                interactive: true,
                title: '<img src="styles/legend/Turin_municipalities_pop_2.png" /> Turin_municipalities_pop'
            });
var format_Road_main_3classes_3 = new ol.format.GeoJSON();
var features_Road_main_3classes_3 = format_Road_main_3classes_3.readFeatures(json_Road_main_3classes_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Road_main_3classes_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road_main_3classes_3.addFeatures(features_Road_main_3classes_3);
var lyr_Road_main_3classes_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road_main_3classes_3, 
                style: style_Road_main_3classes_3,
                popuplayertitle: 'Road_main_3classes',
                interactive: true,
                title: '<img src="styles/legend/Road_main_3classes_3.png" /> Road_main_3classes'
            });
var format_high_flood_hazard_projected_4 = new ol.format.GeoJSON();
var features_high_flood_hazard_projected_4 = format_high_flood_hazard_projected_4.readFeatures(json_high_flood_hazard_projected_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_high_flood_hazard_projected_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_high_flood_hazard_projected_4.addFeatures(features_high_flood_hazard_projected_4);
var lyr_high_flood_hazard_projected_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_high_flood_hazard_projected_4, 
                style: style_high_flood_hazard_projected_4,
                popuplayertitle: 'high_flood_hazard_projected',
                interactive: false,
                title: '<img src="styles/legend/high_flood_hazard_projected_4.png" /> high_flood_hazard_projected'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Turin_Province_1.setVisible(true);lyr_Turin_municipalities_pop_2.setVisible(true);lyr_Road_main_3classes_3.setVisible(true);lyr_high_flood_hazard_projected_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Turin_Province_1,lyr_Turin_municipalities_pop_2,lyr_Road_main_3classes_3,lyr_high_flood_hazard_projected_4];
lyr_Turin_Province_1.set('fieldAliases', {'COD_RIP': 'COD_RIP', 'COD_REG': 'COD_REG', 'COD_PROV': 'COD_PROV', 'COD_CM': 'COD_CM', 'COD_UTS': 'COD_UTS', 'DEN_PROV': 'DEN_PROV', 'DEN_CM': 'DEN_CM', 'DEN_UTS': 'DEN_UTS', 'SIGLA': 'SIGLA', 'TIPO_UTS': 'TIPO_UTS', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Turin_municipalities_pop_2.set('fieldAliases', {'COMUNE': 'COMUNE', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'POP_TOT': 'POP_TOT', });
lyr_Road_main_3classes_3.set('fieldAliases', {'osm_id': 'osm_id', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'maxspeed': 'maxspeed', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_high_flood_hazard_projected_4.set('fieldAliases', {'scenario': 'scenario', });
lyr_Turin_Province_1.set('fieldImages', {'COD_RIP': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_PROV': 'TextEdit', 'COD_CM': 'TextEdit', 'COD_UTS': 'TextEdit', 'DEN_PROV': 'TextEdit', 'DEN_CM': 'TextEdit', 'DEN_UTS': 'TextEdit', 'SIGLA': 'TextEdit', 'TIPO_UTS': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Turin_municipalities_pop_2.set('fieldImages', {'COMUNE': 'TextEdit', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'POP_TOT': 'Range', });
lyr_Road_main_3classes_3.set('fieldImages', {'osm_id': 'Hidden', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'Hidden', 'maxspeed': 'Range', 'bridge': 'Hidden', 'tunnel': 'Hidden', });
lyr_high_flood_hazard_projected_4.set('fieldImages', {'scenario': 'TextEdit', });
lyr_Turin_Province_1.set('fieldLabels', {'COD_RIP': 'no label', 'COD_REG': 'header label - visible with data', 'COD_PROV': 'no label', 'COD_CM': 'no label', 'COD_UTS': 'no label', 'DEN_PROV': 'no label', 'DEN_CM': 'no label', 'DEN_UTS': 'no label', 'SIGLA': 'no label', 'TIPO_UTS': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Turin_municipalities_pop_2.set('fieldLabels', {'COMUNE': 'inline label - visible with data', 'POP_TOT': 'inline label - always visible', });
lyr_Road_main_3classes_3.set('fieldLabels', {'fclass': 'inline label - always visible', 'name': 'inline label - always visible', 'maxspeed': 'inline label - always visible', });
lyr_high_flood_hazard_projected_4.set('fieldLabels', {'scenario': 'no label', });
lyr_high_flood_hazard_projected_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});