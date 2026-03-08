var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_LINESALURAN_1 = new ol.format.GeoJSON();
var features_LINESALURAN_1 = format_LINESALURAN_1.readFeatures(json_LINESALURAN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LINESALURAN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LINESALURAN_1.addFeatures(features_LINESALURAN_1);
var lyr_LINESALURAN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LINESALURAN_1, 
                style: style_LINESALURAN_1,
                popuplayertitle: 'LINE SALURAN',
                interactive: true,
                title: '<img src="styles/legend/LINESALURAN_1.png" /> LINE SALURAN'
            });
var format_TITIKSALURAN_2 = new ol.format.GeoJSON();
var features_TITIKSALURAN_2 = format_TITIKSALURAN_2.readFeatures(json_TITIKSALURAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TITIKSALURAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKSALURAN_2.addFeatures(features_TITIKSALURAN_2);
var lyr_TITIKSALURAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TITIKSALURAN_2, 
                style: style_TITIKSALURAN_2,
                popuplayertitle: 'TITIK SALURAN',
                interactive: true,
                title: '<img src="styles/legend/TITIKSALURAN_2.png" /> TITIK SALURAN'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_LINESALURAN_1.setVisible(true);lyr_TITIKSALURAN_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_LINESALURAN_1,lyr_TITIKSALURAN_2];
lyr_LINESALURAN_1.set('fieldAliases', {'id': 'id', 'Nama Paket': 'Nama Paket', 'T.A': 'T.A', 'Panjang': 'Panjang', 'Desa': 'Desa', 'Kecamatan': 'Kecamatan', });
lyr_TITIKSALURAN_2.set('fieldAliases', {'Id': 'Id', 'Nama_Paket': 'Nama_Paket', 'T_A': 'T_A', 'T_Awal': 'T_Awal', 'T__Akhir': 'T__Akhir', 'Koor__X': 'Koor__X', 'Koor__Y': 'Koor__Y', });
lyr_LINESALURAN_1.set('fieldImages', {'id': 'TextEdit', 'Nama Paket': 'TextEdit', 'T.A': 'TextEdit', 'Panjang': 'TextEdit', 'Desa': 'TextEdit', 'Kecamatan': 'TextEdit', });
lyr_TITIKSALURAN_2.set('fieldImages', {'Id': '', 'Nama_Paket': '', 'T_A': '', 'T_Awal': '', 'T__Akhir': '', 'Koor__X': '', 'Koor__Y': '', });
lyr_LINESALURAN_1.set('fieldLabels', {'id': 'hidden field', 'Nama Paket': 'inline label - visible with data', 'T.A': 'inline label - visible with data', 'Panjang': 'inline label - visible with data', 'Desa': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', });
lyr_TITIKSALURAN_2.set('fieldLabels', {'Id': 'hidden field', 'Nama_Paket': 'inline label - visible with data', 'T_A': 'inline label - visible with data', 'T_Awal': 'hidden field', 'T__Akhir': 'hidden field', 'Koor__X': 'inline label - visible with data', 'Koor__Y': 'inline label - visible with data', });
lyr_TITIKSALURAN_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});