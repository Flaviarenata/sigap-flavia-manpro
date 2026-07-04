// ===================== STORAGE =====================
var LS={
  get:function(k){try{return JSON.parse(localStorage.getItem('sigap_'+k));}catch(e){return null;}},
  set:function(k,v){localStorage.setItem('sigap_'+k,JSON.stringify(v));},
  del:function(k){localStorage.removeItem('sigap_'+k);}
};

// ===================== HELPERS =====================
function el(id){return document.getElementById(id);}
function nowStr(){var d=new Date();return d.toLocaleDateString('id-ID')+' '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});}
function rp(n){return 'Rp '+Number(n).toLocaleString('id-ID');}
function getStatus(s,m){var p=s/m*100;return p>=100?'Aman':p>=60?'Waspada':'Kritis';}
function badge(s){if(s==='Aman')return '<span class="badge bg">Aman</span>';if(s==='Waspada')return '<span class="badge by">Waspada</span>';return '<span class="badge br">Kritis</span>';}
function scolor(s){return s==='Aman'?'var(--green)':s==='Waspada'?'var(--yellow)':'var(--red)';}
function se(id,v){var e=el(id);if(e)e.textContent=v;}
function si(id,h){var e=el(id);if(e)e.innerHTML=h;}
function toast(msg){
  var t=el('toast');if(!t)return;
  t.textContent=msg;t.classList.add('show');
  clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('show');},3000);
}
function openModal(id){var e=el(id);if(e)e.classList.add('open');}
function closeModal(id){var e=el(id);if(e)e.classList.remove('open');}

// ===================== DEFAULT DATA =====================
var D_STOK=[
  {id:1,kom:'Beras Premium',stok:1240,min:800,supplier:'PT Bulog Depok',waktu:'Hari ini 07:30'},
  {id:2,kom:'Beras Medium',stok:980,min:700,supplier:'PT Bulog Depok',waktu:'Hari ini 07:30'},
  {id:3,kom:'Cabai Rawit',stok:12,min:50,supplier:'CV Agro Jaya',waktu:'Hari ini 06:15'},
  {id:4,kom:'Cabai Merah',stok:38,min:60,supplier:'CV Agro Jaya',waktu:'Hari ini 07:00'},
  {id:5,kom:'Bawang Merah',stok:145,min:100,supplier:'UD Sumber Tani',waktu:'Kemarin 18:00'},
  {id:6,kom:'Minyak Goreng',stok:820,min:500,supplier:'PT Salim Ivomas',waktu:'Hari ini 07:45'},
  {id:7,kom:'Daging Sapi',stok:48,min:80,supplier:'RPH Depok',waktu:'Hari ini 05:30'},
  {id:8,kom:'Telur Ayam',stok:1538,min:900,supplier:'PT Charoen Pokphand',waktu:'Hari ini 07:00'}
];
var D_HARGA=[
  {id:1,kom:'Beras Premium',pasar:'Pasar Agung Depok',harga:13900,het:14400,satuan:'per kg',petugas:'Ahmad Fauzi',tgl:'2026-06-30'},
  {id:2,kom:'Beras Medium',pasar:'Pasar Kemiri Muka',harga:11800,het:12500,satuan:'per kg',petugas:'Ahmad Fauzi',tgl:'2026-06-30'},
  {id:3,kom:'Cabai Rawit',pasar:'Pasar Kemiri Muka',harga:86000,het:59000,satuan:'per kg',petugas:'Siti Nurhaliza',tgl:'2026-06-30'},
  {id:4,kom:'Cabai Merah',pasar:'Pasar Sukmajaya',harga:68000,het:53000,satuan:'per kg',petugas:'Siti Nurhaliza',tgl:'2026-06-30'},
  {id:5,kom:'Bawang Merah',pasar:'Pasar Cisalak',harga:32000,het:36500,satuan:'per kg',petugas:'Ahmad Fauzi',tgl:'2026-06-30'},
  {id:6,kom:'Minyak Goreng',pasar:'Pasar Agung Depok',harga:14200,het:14000,satuan:'per liter',petugas:'Ahmad Fauzi',tgl:'2026-06-30'},
  {id:7,kom:'Daging Sapi',pasar:'Pasar Cisalak',harga:138000,het:130000,satuan:'per kg',petugas:'Siti Nurhaliza',tgl:'2026-06-30'},
  {id:8,kom:'Telur Ayam',pasar:'Pasar Kemiri Muka',harga:26500,het:27000,satuan:'per kg',petugas:'Ahmad Fauzi',tgl:'2026-06-30'}
];
var D_USER=[
  {id:1,nama:'Budi Santoso',email:'budi.s@depok.go.id',nip:'198501012010011001',role:'Admin Dinas',login:'30 Jun 2026 08:00',status:'Aktif'},
  {id:2,nama:'Dr. Hj. Ratna Wulandari',email:'ratna.w@depok.go.id',nip:'197203152000032001',role:'Kepala Dinas',login:'30 Jun 2026 10:30',status:'Aktif'},
  {id:3,nama:'Ahmad Fauzi',email:'ahmad.f@depok.go.id',nip:'199001012015011002',role:'Petugas Lapangan',login:'30 Jun 2026 07:45',status:'Aktif'},
  {id:4,nama:'Siti Nurhaliza',email:'siti.n@depok.go.id',nip:'199205202018012003',role:'Operator Pasar',login:'30 Jun 2026 08:00',status:'Aktif'},
  {id:5,nama:'Ridwan Kamil S.',email:'ridwan.k@depok.go.id',nip:'199308102017011004',role:'Petugas Lapangan',login:'27 Jun 2026 18:00',status:'Tidak Aktif'}
];
var D_LAPORAN=[
  {id:1,nama:'Laporan Harian Ketahanan Pangan',periode:'30 Jun 2026',oleh:'Admin Dinas',tgl:'30 Jun 2026 07:00',status:'Selesai'},
  {id:2,nama:'Laporan Mingguan W26/2026',periode:'22-28 Jun 2026',oleh:'Admin Dinas',tgl:'28 Jun 2026 06:00',status:'Selesai'},
  {id:3,nama:'Laporan Bulanan Mei 2026',periode:'1-31 Mei 2026',oleh:'Kepala Dinas',tgl:'1 Jun 2026 08:00',status:'Disetujui'},
  {id:4,nama:'Laporan Khusus Cabai Rawit',periode:'Jun 2026',oleh:'Petugas Lapangan',tgl:'27 Jun 2026 14:30',status:'Review'},
  {id:5,nama:'Laporan Harian Ketahanan Pangan',periode:'27 Jun 2026',oleh:'Admin Dinas',tgl:'27 Jun 2026 07:00',status:'Selesai'}
];
var D_NOTIF=[
  {id:1,tipe:'kritis',kategori:'stok',judul:'KRITIS: Stok Cabai Rawit Hampir Habis',desc:'Stok tersisa 12 ton dari minimum 50 ton. Kecamatan Sukmajaya & Cimanggis paling terdampak.',waktu:'30 Jun 2026 07:53 WIB',done:false,langkah:['Hubungi CV Agro Jaya segera','Koordinasi dengan Dinas Perdagangan','Aktifkan stok cadangan di gudang Sukmajaya','Buat surat perintah pengadaan darurat'],pj:'Kabid Distribusi Pangan',deadline:'30 Jun 2026 23:59',lok:'Sukmajaya, Cimanggis'},
  {id:2,tipe:'kritis',kategori:'harga',judul:'KRITIS: Harga Cabai Rawit +45,8% di atas HET',desc:'Harga Rp 86.000/kg vs HET Rp 59.000/kg. Selisih Rp 27.000/kg.',waktu:'30 Jun 2026 06:30 WIB',done:false,langkah:['Laporkan ke Dinas Perdagangan','Koordinasi sidak pasar bersama tim pengawas','Siapkan data untuk operasi pasar murah'],pj:'Kabid Ketersediaan',deadline:'1 Jul 2026 12:00',lok:'Pasar Kemiri Muka, Pasar Sukmajaya'},
  {id:3,tipe:'kritis',kategori:'langka',judul:'KRITIS: Potensi Kelangkaan Cabai Rawit 8 Hari',desc:'Prediksi AI: stok habis dalam 8 hari jika tidak ada pasokan masuk. Akurasi 87,4%.',waktu:'30 Jun 2026 06:00 WIB',done:false,langkah:['Aktifkan status siaga kelangkaan','Kirim surat ke BUMD Pangan Jawa Barat','Informasikan ke masyarakat via media sosial'],pj:'Kepala Dinas',deadline:'2 Jul 2026',lok:'Seluruh Kota Depok'},
  {id:4,tipe:'waspada',kategori:'harga',judul:'WASPADA: Harga Cabai Merah +28,3% di atas HET',desc:'Pasar Kemiri Muka: Rp 68.000/kg vs HET Rp 53.000/kg.',waktu:'30 Jun 2026 05:45 WIB',done:false,langkah:['Pantau harga di 5 pasar utama tiap hari','Koordinasi dengan pedagang untuk menahan kenaikan'],pj:'Petugas Lapangan',deadline:'2 Jul 2026',lok:'Pasar Kemiri Muka'},
  {id:5,tipe:'waspada',kategori:'stok',judul:'WASPADA: IKP Kecamatan Tapos Turun ke 62',desc:'IKP turun 8 poin menjadi 62, mendekati batas kritis (60).',waktu:'30 Jun 2026 05:00 WIB',done:false,langkah:['Kunjungan lapangan ke Kecamatan Tapos','Identifikasi penyebab penurunan IKP'],pj:'Petugas Lapangan Wilayah Timur',deadline:'1 Jul 2026',lok:'Kecamatan Tapos'},
  {id:6,tipe:'waspada',kategori:'stok',judul:'WASPADA: Stok Daging Sapi di Bawah 75%',desc:'Stok 48 ton dari ambang waspada 64 ton. Pasokan RPH Depok berkurang.',waktu:'29 Jun 2026 20:00 WIB',done:false,langkah:['Hubungi RPH Depok untuk memastikan pasokan','Koordinasi dengan pemasok dari Jawa Tengah'],pj:'Kabid Ketersediaan',deadline:'1 Jul 2026',lok:'RPH Depok, Pasar Cisalak'},
  {id:7,tipe:'waspada',kategori:'harga',judul:'WASPADA: Harga Daging Sapi +6,2% di atas HET',desc:'Harga Rp 138.000/kg vs HET Rp 130.000/kg di Pasar Cisalak.',waktu:'29 Jun 2026 19:30 WIB',done:false,langkah:['Koordinasi dengan Asosiasi Peternak Sapi Depok','Pertimbangkan operasi pasar minggu depan'],pj:'Petugas Lapangan',deadline:'2 Jul 2026',lok:'Pasar Cisalak, Pasar Tapos'}
];
var D_AKT=[
  {tipe:'login',user:'Budi Santoso',aksi:'Login sebagai Admin Dinas',waktu:'30 Jun 2026 08:00',warna:'var(--blue)'},
  {tipe:'stok',user:'Ahmad Fauzi',aksi:'Memperbarui stok Beras Premium: 1.240 ton',waktu:'30 Jun 2026 07:30',warna:'var(--green)'},
  {tipe:'harga',user:'Siti Nurhaliza',aksi:'Input harga Cabai Rawit: Rp 86.000/kg di Pasar Kemiri Muka',waktu:'30 Jun 2026 06:30',warna:'var(--yellow)'},
  {tipe:'laporan',user:'Admin Dinas',aksi:'Membuat Laporan Harian Ketahanan Pangan',waktu:'30 Jun 2026 07:00',warna:'var(--blue)'},
  {tipe:'harga',user:'Ahmad Fauzi',aksi:'Input harga Telur Ayam: Rp 26.500/kg',waktu:'30 Jun 2026 07:15',warna:'var(--yellow)'},
  {tipe:'stok',user:'Ahmad Fauzi',aksi:'Memperbarui stok Minyak Goreng: 820 ton',waktu:'30 Jun 2026 07:45',warna:'var(--green)'},
  {tipe:'login',user:'Dr. Hj. Ratna W.',aksi:'Login sebagai Kepala Dinas',waktu:'30 Jun 2026 10:30',warna:'var(--blue)'},
  {tipe:'user',user:'Admin Dinas',aksi:'Memperbarui data user: Ahmad Fauzi',waktu:'29 Jun 2026 16:00',warna:'var(--muted)'},
  {tipe:'stok',user:'Ahmad Fauzi',aksi:'Menambah stok Cabai Rawit: 15 ton dari CV Agro Jaya',waktu:'29 Jun 2026 14:00',warna:'var(--green)'},
  {tipe:'laporan',user:'Admin Dinas',aksi:'Export Laporan Mingguan ke Excel',waktu:'29 Jun 2026 09:00',warna:'var(--blue)'}
];
var KECAMATAN=[
  {name:'Beji',ikp:82,stok:'Aman',harga:'Rp 13.900',pasar:3},
  {name:'Pancoran Mas',ikp:79,stok:'Aman',harga:'Rp 14.100',pasar:2},
  {name:'Cipayung',ikp:75,stok:'Aman',harga:'Rp 13.800',pasar:2},
  {name:'Sawangan',ikp:70,stok:'Waspada',harga:'Rp 14.500',pasar:2},
  {name:'Limo',ikp:80,stok:'Aman',harga:'Rp 13.700',pasar:2},
  {name:'Sukmajaya',ikp:55,stok:'Kritis',harga:'Rp 15.200',pasar:3},
  {name:'Cimanggis',ikp:58,stok:'Kritis',harga:'Rp 15.000',pasar:3},
  {name:'Bojongsari',ikp:73,stok:'Aman',harga:'Rp 13.950',pasar:2},
  {name:'Cinere',ikp:77,stok:'Aman',harga:'Rp 14.000',pasar:2},
  {name:'Tapos',ikp:62,stok:'Waspada',harga:'Rp 14.800',pasar:3},
  {name:'Cilodong',ikp:76,stok:'Aman',harga:'Rp 13.850',pasar:2}
];

// ===================== GETTERS =====================
function getStok(){return LS.get('stok')||JSON.parse(JSON.stringify(D_STOK));}
function getHarga(){return LS.get('harga')||JSON.parse(JSON.stringify(D_HARGA));}
var APP_TODAY='2026-06-30'; // tanggal "hari ini" acuan data seed SIGAP

// ===================== NOTIFIKASI OTOMATIS (berbasis aturan real-time) =====================
// Riwayat notifikasi yang sudah pernah selesai ditangani (log historis, bukan simulasi kondisi saat ini)
var D_NOTIF_RESOLVED=[
  {id:'hist-1',tipe:'kritis',kategori:'stok',judul:'KRITIS: Stok Bawang Merah Sempat Habis',desc:'Stok sempat 8 ton di bawah minimum. Sudah diisi ulang oleh CV Tani Makmur 65 ton.',waktu:'2 Jul 2026 09:10',done:true,langkah:['Restok darurat dari CV Tani Makmur','Distribusi ke Sawangan diprioritaskan'],pj:'Kabid Distribusi Pangan',deadline:'Selesai',lok:'Sawangan'},
  {id:'hist-2',tipe:'waspada',kategori:'harga',judul:'WASPADA: Harga Minyak Goreng Sempat di Atas HET',desc:'Sempat naik ke Rp 16.200/L (HET Rp 15.500/L). Sudah kembali normal setelah operasi pasar.',waktu:'1 Jul 2026 14:20',done:true,langkah:['Operasi pasar murah di Pasar Kemiri Muka','Koordinasi dengan distributor utama'],pj:'Kabid Ketersediaan',deadline:'Selesai',lok:'Pasar Kemiri Muka'},
  {id:'hist-3',tipe:'waspada',kategori:'data',judul:'Data Harga Telur Ayam Sempat Telat Diperbarui',desc:'Operator pasar sempat telat input data 1 hari. Sudah diperbarui dan diingatkan agar rutin update harian.',waktu:'30 Jun 2026 20:00',done:true,langkah:['Hubungi operator pasar terkait','Data telah diperbarui'],pj:'Operator Pasar',deadline:'Selesai',lok:'Pasar Agung Depok'},
  {id:'hist-4',tipe:'waspada',kategori:'prediksi',judul:'Prediksi AI: Harga Daging Sapi Sempat Diperkirakan Naik',desc:'Model sempat memprediksi kenaikan 6% namun stabil setelah pasokan RPH Depok normal kembali.',waktu:'29 Jun 2026 08:00',done:true,langkah:['Pantau pasokan RPH Depok','Tidak diperlukan intervensi lanjutan'],pj:'Tim Analis SIGAP AI',deadline:'Selesai',lok:'Kota Depok'},
  {id:'hist-5',tipe:'kritis',kategori:'langka',judul:'KRITIS: Stok Cabai Merah Sempat Kritis di Cimanggis',desc:'Stok sempat di bawah 40% minimum. Sudah diatasi dengan distribusi tambahan dari CV Agro Jaya.',waktu:'27 Jun 2026 07:30',done:true,langkah:['Distribusi darurat dari CV Agro Jaya','Monitor harian selama 1 minggu'],pj:'Kabid Distribusi Pangan',deadline:'Selesai',lok:'Cimanggis'},
  {id:'hist-6',tipe:'waspada',kategori:'harga',judul:'WASPADA: Harga Beras Medium Sempat Fluktuatif',desc:'Sempat naik tipis 3% akibat cuaca, kembali stabil dalam 2 hari.',waktu:'25 Jun 2026 11:00',done:true,langkah:['Pantau pasokan Bulog','Tidak diperlukan intervensi'],pj:'Kabid Ketersediaan',deadline:'Selesai',lok:'Kota Depok'}
];

function buildAutoNotif(){
  var stok=getStok(),harga=getHarga();
  var dismissed=LS.get('notif_dismissed')||[];
  var list=[];

  // 1) Stok kritis/waspada - "Stok X tinggal sedikit"
  stok.forEach(function(r){
    var st=getStatus(r.stok,r.min);
    if(st==='Kritis'||st==='Waspada'){
      var id='stok-'+r.kom;
      list.push({id:id,tipe:st==='Kritis'?'kritis':'waspada',kategori:st==='Kritis'?'langka':'stok',
        judul:(st==='Kritis'?'KRITIS':'WASPADA')+': Stok '+r.kom+' '+(st==='Kritis'?'Tinggal Sedikit':'Menipis'),
        desc:'Stok tersisa '+r.stok+' ton dari minimum aman '+r.min+' ton ('+Math.round(r.stok/r.min*100)+'%). Supplier: '+r.supplier+'.',
        waktu:r.waktu||'Baru saja',done:dismissed.indexOf(id)>=0,
        langkah:['Hubungi supplier '+r.supplier+' untuk restok segera','Koordinasi dengan Dinas Perdagangan','Siapkan rencana distribusi darurat jika stok terus turun'],
        pj:'Kabid Distribusi Pangan',deadline:st==='Kritis'?'1x24 jam':'3 hari',lok:'Kota Depok'});
    }
  });

  // 2) Harga melewati HET - berlaku untuk semua komoditas, bukan cuma cabai
  harga.forEach(function(r){
    if(r.harga>r.het){
      var pct=((r.harga-r.het)/r.het*100);
      var id2='harga-'+r.kom;
      list.push({id:id2,tipe:pct>=25?'kritis':'waspada',kategori:'harga',
        judul:(pct>=25?'KRITIS':'WASPADA')+': Harga '+r.kom+' +'+pct.toFixed(1)+'% di Atas HET',
        desc:'Harga '+rp(r.harga)+' '+r.satuan+' vs HET '+rp(r.het)+' di '+r.pasar+'. Selisih '+rp(r.harga-r.het)+'.',
        waktu:r.tgl,done:dismissed.indexOf(id2)>=0,
        langkah:['Laporkan ke Dinas Perdagangan','Koordinasi sidak pasar bersama tim pengawas','Siapkan operasi pasar murah jika berlanjut'],
        pj:'Kabid Ketersediaan',deadline:'1x24 jam',lok:r.pasar});
    }
  });

  // 3) Data belum diperbarui hari ini
  stok.forEach(function(r){
    if(!/^Hari ini/i.test(r.waktu||'')){
      var id3='stale-stok-'+r.kom;
      list.push({id:id3,tipe:'waspada',kategori:'data',judul:'Data Stok '+r.kom+' Belum Diperbarui Hari Ini',
        desc:'Pembaruan terakhir: '+r.waktu+'. Mohon petugas lapangan memperbarui data stok terbaru.',
        waktu:r.waktu,done:dismissed.indexOf(id3)>=0,
        langkah:['Hubungi petugas lapangan penanggung jawab '+r.kom,'Input data stok terbaru melalui menu Stok'],
        pj:'Petugas Lapangan',deadline:'Hari ini',lok:'-'});
    }
  });
  harga.forEach(function(r){
    if(r.tgl!==APP_TODAY){
      var id4='stale-harga-'+r.kom;
      list.push({id:id4,tipe:'waspada',kategori:'data',judul:'Data Harga '+r.kom+' Belum Diperbarui Hari Ini',
        desc:'Data harga terakhir tanggal '+r.tgl+'. Mohon operator pasar input harga harian terbaru.',
        waktu:r.tgl,done:dismissed.indexOf(id4)>=0,
        langkah:['Hubungi operator pasar '+r.pasar,'Input harga harian melalui menu Harga'],
        pj:'Operator Pasar',deadline:'Hari ini',lok:r.pasar});
    }
  });

  // 4) Prediksi kenaikan harga dari mesin AI
  stok.forEach(function(r){
    var p=typeof predictKom==='function'?predictKom(r.kom):null;
    if(p&&p.hargaPct7>=5){
      var id5='pred-'+r.kom;
      list.push({id:id5,tipe:p.hargaPct7>=10?'kritis':'waspada',kategori:'prediksi',
        judul:'Prediksi AI: Harga '+r.kom+' Naik '+p.hargaPct7.toFixed(1)+'% Minggu Depan',
        desc:p.narasi.replace(/<[^>]+>/g,''),
        waktu:'Analisis AI SIGAP',done:dismissed.indexOf(id5)>=0,
        langkah:p.langkah,pj:'Tim Analis SIGAP AI',deadline:'7 hari ke depan',lok:'Kota Depok'});
    }
  });

  var order={kritis:0,waspada:1};
  list.sort(function(a,b){return (order[a.tipe]||2)-(order[b.tipe]||2);});
  return list.concat(D_NOTIF_RESOLVED);
}

function getNotif(){return buildAutoNotif();}
function getUser(){return LS.get('user')||JSON.parse(JSON.stringify(D_USER));}
function getLaporan(){return LS.get('laporan')||JSON.parse(JSON.stringify(D_LAPORAN));}
function getAkt(){return LS.get('akt')||JSON.parse(JSON.stringify(D_AKT));}

function addAkt(tipe,aksi){
  var data=getAkt();
  var warna=tipe==='stok'?'var(--green)':tipe==='harga'?'var(--yellow)':tipe==='login'?'var(--blue)':'var(--muted)';
  data.unshift({tipe:tipe,user:el('suname')?el('suname').textContent:'User',aksi:aksi,waktu:nowStr(),warna:warna});
  if(data.length>60)data=data.slice(0,60);
  LS.set('akt',data);
  if(el('list-akt'))renderAktivitas();
}

// ===================== STOK =====================
var stokPage=1,stokPerPage=5;
function renderStok(){
  var all=getStok(),tb=el('tb-stok');if(!tb)return;
  var a=0,w=0,k=0,tot=0;
  all.forEach(function(r){var s=getStatus(r.stok,r.min);if(s==='Aman')a++;else if(s==='Waspada')w++;else k++;tot+=r.stok;});
  se('c-a',a);se('c-w',w);se('c-k',k);se('c-t',tot.toLocaleString('id-ID'));

  var q=(el('stok-search')&&el('stok-search').value||'').toLowerCase().trim();
  var statusF=el('stok-filter-status')?el('stok-filter-status').value:'';
  var filtered=all.map(function(r,idx){return {r:r,idx:idx};}).filter(function(o){
    var matchQ=!q||o.r.kom.toLowerCase().indexOf(q)>=0||(o.r.supplier||'').toLowerCase().indexOf(q)>=0;
    var matchS=!statusF||getStatus(o.r.stok,o.r.min)===statusF;
    return matchQ&&matchS;
  });

  var totalPages=Math.max(1,Math.ceil(filtered.length/stokPerPage));
  if(stokPage>totalPages)stokPage=totalPages;
  var pageItems=filtered.slice((stokPage-1)*stokPerPage,stokPage*stokPerPage);

  var rows='';
  pageItems.forEach(function(o){
    var i=o.idx,r=o.r,s=getStatus(r.stok,r.min),p=Math.min(100,Math.round(r.stok/r.min*100));
    var img=localStorage.getItem('sigap_kom_img_'+r.kom);
    var thumb=img?'<img src="'+img+'" style="width:28px;height:28px;border-radius:6px;object-fit:cover;margin-right:8px;vertical-align:middle">':'<span style="display:inline-block;width:28px;height:28px;border-radius:6px;background:rgba(255,255,255,.08);margin-right:8px;vertical-align:middle;text-align:center;line-height:28px;font-size:12px">📦</span>';
    rows+='<tr style="cursor:pointer" onclick="bukaDetailStok('+i+')">'
      +'<td>'+(i+1)+'</td><td>'+thumb+'<strong>'+r.kom+'</strong></td>'
      +'<td><strong>'+r.stok.toLocaleString('id-ID')+' ton</strong></td>'
      +'<td>'+r.min.toLocaleString('id-ID')+' ton</td>'
      +'<td>'+p+'%</td>'
      +'<td style="min-width:80px"><div class="pb"><div class="pf" style="width:'+p+'%;background:'+scolor(s)+'"></div></div></td>'
      +'<td>'+badge(s)+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+(r.supplier||'--')+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+r.waktu+'</td>'
      +'<td onclick="event.stopPropagation()"><div class="bg2">'
      +(window.currentRole==='kepala'?'<span style="font-size:12px;color:var(--muted)">Baca Saja</span>'
        :'<button class="btn bout bsm" onclick="editStok('+i+')">Edit</button>'
        +'<button class="btn bdng bsm" onclick="hapusStok('+i+')">Hapus</button>')
      +'</div></td></tr>';
  });
  tb.innerHTML=rows||'<tr class="empty"><td colspan="10">Tidak ada data yang cocok.</td></tr>';
  renderPagination('stok-pagination',stokPage,totalPages,'stok');
  if(el('stok-upd'))el('stok-upd').textContent='Diperbarui: '+nowStr();
  renderDash();
}

function renderPagination(containerId,page,totalPages,type){
  var c=el(containerId);if(!c)return;
  if(totalPages<=1){c.innerHTML='';return;}
  var fn=type==='stok'?'goStokPage':'goHargaPage';
  var html='';
  html+='<button class="btn bout bsm" '+(page<=1?'disabled':'')+' onclick="'+fn+'('+(page-1)+')">&laquo; Prev</button>';
  for(var p=1;p<=totalPages;p++){
    html+='<button class="btn '+(p===page?'bpri':'bout')+' bsm" onclick="'+fn+'('+p+')">'+p+'</button>';
  }
  html+='<button class="btn bout bsm" '+(page>=totalPages?'disabled':'')+' onclick="'+fn+'('+(page+1)+')">Next &raquo;</button>';
  c.innerHTML=html;
}
function goStokPage(p){stokPage=p;renderStok();}
function goHargaPage(p){hargaPage=p;renderHarga();}

function bukaDetailStok(i){
  var r=getStok()[i],s=getStatus(r.stok,r.min),p=Math.min(100,Math.round(r.stok/r.min*100));
  var c=scolor(s),bg=s==='Aman'?'rgba(34,197,94,.1)':s==='Waspada'?'rgba(245,158,11,.1)':'rgba(239,68,68,.1)';
  var img=localStorage.getItem('sigap_kom_img_'+r.kom);
  si('dk-body','<div style="border-left:4px solid '+c+';padding:14px;background:'+bg+';border-radius:0 10px 10px 0;margin-bottom:16px;display:flex;align-items:center;gap:12px">'
    +(img?'<img src="'+img+'" style="width:52px;height:52px;border-radius:10px;object-fit:cover;flex-shrink:0">':'')
    +'<div><div style="font-size:18px;font-weight:700;color:#fff">'+r.kom+'</div>'
    +'<div style="margin-top:6px">'+badge(s)+'</div></div></div>'
    +'<div class="stat2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">'
    +'<div style="padding:14px;background:rgba(255,255,255,.05);border-radius:10px;text-align:center"><div style="font-size:10px;color:var(--dim)">STOK TERSEDIA</div><div style="font-size:28px;font-weight:700;color:'+c+'">'+r.stok.toLocaleString('id-ID')+'</div><div style="font-size:11px;color:var(--muted)">ton</div></div>'
    +'<div style="padding:14px;background:rgba(255,255,255,.05);border-radius:10px;text-align:center"><div style="font-size:10px;color:var(--dim)">MINIMUM AMAN</div><div style="font-size:28px;font-weight:700;color:#fff">'+r.min.toLocaleString('id-ID')+'</div><div style="font-size:11px;color:var(--muted)">ton</div></div>'
    +'</div>'
    +'<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:12px;color:var(--muted)">Progress Stok</span><strong style="color:'+c+'">'+p+'%</strong></div>'
    +'<div class="pb" style="height:10px"><div class="pf" style="width:'+p+'%;background:'+c+'"></div></div></div>'
    +'<div style="display:flex;gap:8px">'
    +(window.currentRole==='kepala'
      ?'<div style="flex:1;text-align:center;padding:11px;background:rgba(255,255,255,.04);border-radius:8px;color:var(--muted);font-size:13px">Mode Baca Saja &mdash; Kepala Dinas</div>'
      :'<button class="btn bpri" style="flex:1" onclick="closeModal(\'m-dk\');editStok('+i+')">Edit Stok</button>'
      +'<button class="btn bdng bsm" onclick="closeModal(\'m-dk\');hapusStok('+i+')">Hapus</button>')
    +'<button class="btn bout" onclick="closeModal(\'m-dk\')">Tutup</button></div>');
  openModal('m-dk');
}

// ===================== GUARD HAK AKSES (pertahanan berlapis, bukan cuma sembunyikan tombol) =====================
function canEditStok(){
  if(window.currentRole==='kepala'){toast('Kepala Dinas hanya memiliki akses baca untuk Stok Komoditas.');return false;}
  if(window.currentRole==='operator'){toast('Operator Pasar tidak memiliki akses ke Stok Komoditas.');return false;}
  return true;
}
function canEditHarga(){
  if(window.currentRole==='kepala'){toast('Kepala Dinas hanya memiliki akses baca untuk Harga Pasar.');return false;}
  return true;
}
function canEditHargaRow(){
  if(window.currentRole==='kepala'){toast('Kepala Dinas hanya memiliki akses baca untuk Harga Pasar.');return false;}
  if(window.currentRole==='operator'){toast('Operator Pasar hanya bisa menambah data harga, tidak bisa mengubah/menghapus.');return false;}
  return true;
}

function simpanStok(){
  if(!canEditStok())return;
  var kom=el('fs-k').value,stok=parseInt(el('fs-s').value)||0,min=parseInt(el('fs-m').value)||0;
  if(!stok||!min){toast('Stok dan minimum wajib diisi!');return;}
  var data=getStok();
  data.push({id:Date.now(),kom:kom,stok:stok,min:min,supplier:el('fs-sup').value,waktu:nowStr()});
  LS.set('stok',data);
  var imgFile=el('fs-img')&&el('fs-img').files&&el('fs-img').files[0];
  var finish=function(){
    closeModal('m-ts');
    el('fs-s').value='';el('fs-m').value='';el('fs-sup').value='';if(el('fs-img'))el('fs-img').value='';
    renderStok();toast('Stok '+kom+' berhasil ditambahkan!');
    addAkt('stok','Tambah stok '+kom+': '+stok+' ton');
  };
  if(imgFile){
    var reader=new FileReader();
    reader.onload=function(ev){localStorage.setItem('sigap_kom_img_'+kom,ev.target.result);finish();};
    reader.readAsDataURL(imgFile);
  } else finish();
}

function editStok(i){
  if(!canEditStok())return;
  var r=getStok()[i];
  el('fe-i').value=i;el('fe-k').value=r.kom;el('fe-s').value=r.stok;el('fe-m').value=r.min;el('fe-sup').value=r.supplier||'';
  if(el('fe-img'))el('fe-img').value='';
  openModal('m-es');
}

function updateStok(){
  if(!canEditStok())return;
  var i=parseInt(el('fe-i').value),data=getStok();
  data[i].stok=parseInt(el('fe-s').value)||0;
  data[i].min=parseInt(el('fe-m').value)||0;
  data[i].supplier=el('fe-sup').value;
  data[i].waktu=nowStr();
  LS.set('stok',data);
  var imgFile=el('fe-img')&&el('fe-img').files&&el('fe-img').files[0];
  var finish=function(){
    closeModal('m-es');renderStok();
    toast('Stok berhasil diperbarui!');addAkt('stok','Update stok '+data[i].kom+': '+data[i].stok+' ton');
  };
  if(imgFile){
    var reader=new FileReader();
    reader.onload=function(ev){localStorage.setItem('sigap_kom_img_'+data[i].kom,ev.target.result);finish();};
    reader.readAsDataURL(imgFile);
  } else finish();
}

function hapusStok(i){
  if(!canEditStok())return;
  var data=getStok(),nama=data[i].kom;
  confirmDelete('Yakin ingin menghapus data stok <strong>'+nama+'</strong>? Tindakan ini tidak dapat dibatalkan.',function(){
    var d=getStok();d.splice(i,1);LS.set('stok',d);renderStok();
    toast('Stok '+nama+' dihapus.');addAkt('stok','Hapus stok '+nama);
  });
}

function resetData(type){
  LS.del(type);
  if(type==='stok')renderStok();else renderHarga();
  toast('Data '+type+' direset ke data awal.');
}

function doExportCSV(type){
  var csv='',fn='';
  if(type==='stok'){
    csv='No,Komoditas,Stok (ton),Min Aman (ton),Persen,Status,Supplier,Diperbarui\n';
    getStok().forEach(function(r,i){
      csv+=(i+1)+','+r.kom+','+r.stok+','+r.min+','+Math.round(r.stok/r.min*100)+'%,'+getStatus(r.stok,r.min)+','+r.supplier+','+r.waktu+'\n';
    });
    fn='SIGAP_Stok_'+new Date().toLocaleDateString('id-ID').replace(/\//g,'-')+'.csv';
  } else {
    csv='Komoditas,Pasar,Harga,HET,Selisih,Persen,Status,Petugas,Tanggal\n';
    getHarga().forEach(function(r){
      var sel=r.harga-r.het,pct=(sel/r.het*100).toFixed(1);
      csv+=r.kom+','+r.pasar+','+r.harga+','+r.het+','+sel+','+pct+'%,'+(sel>0?'Di atas HET':'Di bawah HET')+','+r.petugas+','+r.tgl+'\n';
    });
    fn='SIGAP_Harga_'+new Date().toLocaleDateString('id-ID').replace(/\//g,'-')+'.csv';
  }
  var blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  var link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  link.download=fn;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  toast('File '+fn+' berhasil diunduh!');
  addAkt('laporan','Export CSV '+type);
}

// ===================== HARGA =====================
var hargaPage=1,hargaPerPage=5;
function renderHarga(){
  var all=getHarga(),tb=el('tb-harga');if(!tb)return;

  var pasarSel=el('harga-filter-pasar');
  if(pasarSel&&pasarSel.options.length<=1){
    var pasarSet=Array.from(new Set(all.map(function(r){return r.pasar;})));
    pasarSel.innerHTML='<option value="">Semua Pasar</option>'+pasarSet.map(function(p){return '<option value="'+p+'">'+p+'</option>';}).join('');
  }

  var q=(el('harga-search')&&el('harga-search').value||'').toLowerCase().trim();
  var pasarF=el('harga-filter-pasar')?el('harga-filter-pasar').value:'';
  var hetF=el('harga-filter-het')?el('harga-filter-het').value:'';
  var filtered=all.map(function(r,idx){return {r:r,idx:idx};}).filter(function(o){
    var matchQ=!q||o.r.kom.toLowerCase().indexOf(q)>=0||o.r.pasar.toLowerCase().indexOf(q)>=0;
    var matchP=!pasarF||o.r.pasar===pasarF;
    var matchH=!hetF||(hetF==='atas'?o.r.harga>o.r.het:o.r.harga<=o.r.het);
    return matchQ&&matchP&&matchH;
  });

  var totalPages=Math.max(1,Math.ceil(filtered.length/hargaPerPage));
  if(hargaPage>totalPages)hargaPage=totalPages;
  var pageItems=filtered.slice((hargaPage-1)*hargaPerPage,hargaPage*hargaPerPage);

  var rows='';
  pageItems.forEach(function(o){
    var i=o.idx,r=o.r,sel=r.harga-r.het,pct=(sel/r.het*100).toFixed(1),diatas=sel>0;
    var sc=diatas?'var(--red)':'var(--green)',sb=diatas?'<span class="badge br">Di atas HET</span>':'<span class="badge bg">Sesuai HET</span>';
    rows+='<tr><td><strong>'+r.kom+'</strong></td><td style="font-size:12px">'+r.pasar+'</td>'
      +'<td><strong>'+rp(r.harga)+'</strong></td><td style="color:var(--muted)">'+rp(r.het)+'</td>'
      +'<td style="color:'+sc+'">'+(diatas?'+':'')+rp(sel)+'</td>'
      +'<td style="color:'+sc+'">'+(diatas?'+':'')+pct+'%</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+r.petugas+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+r.tgl+'</td>'
      +'<td>'+sb+'</td>'
      +'<td><div class="bg2">'
      +(window.currentRole==='kepala'
        ?'<span style="font-size:12px;color:var(--muted)">Baca Saja</span>'
        :window.currentRole==='operator'
        ?'<button class="btn bpri bsm" onclick="openModal(\'m-h\')">+ Input Harga</button>'
        :'<button class="btn bpri bsm" onclick="openModal(\'m-h\')" title="Input data harga baru">+ Input</button>'
        +'<button class="btn bout bsm" onclick="editHarga('+i+')">Edit</button>'
        +'<button class="btn bdng bsm" onclick="hapusHarga('+i+')">Hapus</button>')
      +'</div></td></tr>';
  });
  tb.innerHTML=rows||'<tr class="empty"><td colspan="10">Tidak ada data yang cocok.</td></tr>';
  renderPagination('harga-pagination',hargaPage,totalPages,'harga');
  if(el('harga-upd'))el('harga-upd').textContent='Diperbarui: '+nowStr();
  renderDash();
}

function simpanHarga(){
  if(!canEditHarga())return;
  var kv=el('fh-k').value.split('|'),kom=kv[0],het=parseInt(kv[1])||0;
  var harga=parseInt(el('fh-h').value)||0,tgl=el('fh-t').value;
  if(!harga||!tgl){toast('Harga dan tanggal wajib diisi!');return;}
  var data=getHarga();
  data.unshift({id:Date.now(),kom:kom,pasar:el('fh-p').value,harga:harga,het:het,satuan:el('fh-sat').value,petugas:el('fh-pet').value,tgl:tgl});
  LS.set('harga',data);closeModal('m-h');el('fh-h').value='';
  renderHarga();toast('Data harga berhasil disimpan!');
  addAkt('harga','Input harga '+kom+': '+rp(harga));
}

function editHarga(i){
  if(!canEditHargaRow())return;
  var r=getHarga()[i];
  el('ehi').value=i;el('eh-k').value=r.kom;el('eh-p').value=r.pasar;
  el('eh-h').value=r.harga;el('eh-het').value=r.het;
  el('eh-s').value=r.satuan;el('eh-t').value=r.tgl;
  openModal('m-eh');
}

function updateHarga(){
  if(!canEditHargaRow())return;
  var i=parseInt(el('ehi').value),data=getHarga();
  data[i].harga=parseInt(el('eh-h').value)||0;
  data[i].het=parseInt(el('eh-het').value)||0;
  data[i].pasar=el('eh-p').value;
  data[i].tgl=el('eh-t').value;
  LS.set('harga',data);closeModal('m-eh');renderHarga();
  toast('Harga berhasil diperbarui!');addAkt('harga','Edit harga '+data[i].kom);
}

function hapusHarga(i){
  if(!canEditHargaRow())return;
  var data=getHarga(),nama=data[i].kom;
  confirmDelete('Yakin ingin menghapus data harga <strong>'+nama+'</strong> di '+data[i].pasar+'? Tindakan ini tidak dapat dibatalkan.',function(){
    var d=getHarga();d.splice(i,1);LS.set('harga',d);renderHarga();
    toast('Data harga '+nama+' dihapus.');addAkt('harga','Hapus harga '+nama);
  });
}

var hChart=null;
function initHargaChart(){
  var canvas=el('cHDet');if(!canvas)return;
  var existing=Chart.getChart(canvas);
  if(existing){try{existing.destroy();}catch(e){}}
  if(hdetChart){try{hdetChart.destroy();}catch(e){}}
  var D30=[];for(var i=1;i<=30;i++)D30.push('H'+i);
  hdetChart=new Chart(canvas,{type:'line',
    data:{labels:D30,datasets:[
      {label:'Cabai Rawit (rb)',data:D30.map(function(_,i){return 86+i*0.8-Math.sin(i)*2;}),borderColor:'#ef4444',tension:0.3,pointRadius:0},
      {label:'HET (rb)',data:Array(30).fill(59),borderColor:'rgba(239,68,68,.3)',borderDash:[5,5],pointRadius:0}
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:'#94a3b8',font:{size:10}}}},
      scales:{x:{ticks:{color:'#94a3b8',font:{size:10},maxTicksLimit:10},grid:{color:'rgba(255,255,255,.04)'}},
              y:{ticks:{color:'#94a3b8',font:{size:10}},grid:{color:'rgba(255,255,255,.04)'}}}}});
}

function switchHarga(type){
  ['cabai','daging','beras'].forEach(function(t){
    var e=el('hf-'+t);if(!e)return;
    e.style.borderColor=t===type?'var(--blue)':'var(--border)';
    e.style.color=t===type?'var(--blue)':'var(--muted)';
    e.style.background=t===type?'var(--bbg)':'transparent';
  });
  var D30=[];for(var i=1;i<=30;i++)D30.push('H'+i);
  var ds=[];
  if(type==='cabai')ds=[
    {label:'Cabai Rawit',data:D30.map(function(_,i){return 86+i*0.8;}),borderColor:'#ef4444',tension:0.3,pointRadius:0},
    {label:'HET',data:Array(30).fill(59),borderColor:'rgba(239,68,68,.3)',borderDash:[5,5],pointRadius:0}
  ];
  else if(type==='daging')ds=[
    {label:'Daging Sapi',data:D30.map(function(_,i){return 138-i*0.3;}),borderColor:'#f59e0b',tension:0.3,pointRadius:0},
    {label:'HET',data:Array(30).fill(130),borderColor:'rgba(245,158,11,.3)',borderDash:[5,5],pointRadius:0}
  ];
  else ds=[
    {label:'Beras Premium',data:D30.map(function(_,i){return 13.9-i*0.02;}),borderColor:'#3b82f6',tension:0.3,pointRadius:0},
    {label:'HET',data:Array(30).fill(14.4),borderColor:'rgba(59,130,246,.3)',borderDash:[5,5],pointRadius:0}
  ];
  if(hdetChart){hdetChart.data.datasets=ds;hdetChart.update();}
}

// ===================== USER =====================
function renderUser(){
  var all=getUser(),tb=el('tb-user');if(!tb)return;
  var a=0,n=0;all.forEach(function(r){if(r.status==='Aktif')a++;else n++;});
  se('cu-t',all.length);se('cu-a',a);se('cu-n',n);

  var q=(el('user-search')&&el('user-search').value||'').toLowerCase().trim();
  var filtered=all.map(function(r,idx){return {r:r,idx:idx};}).filter(function(o){
    if(!q)return true;
    return o.r.nama.toLowerCase().indexOf(q)>=0||o.r.email.toLowerCase().indexOf(q)>=0||o.r.role.toLowerCase().indexOf(q)>=0;
  });

  var rows='';
  filtered.forEach(function(o){
    var i=o.idx,r=o.r;
    rows+='<tr><td style="font-weight:500">'+r.nama+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+r.email+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+(r.nip||'--')+'</td>'
      +'<td><span class="badge bb">'+r.role+'</span></td>'
      +'<td style="font-size:12px;color:var(--muted)">'+r.login+'</td>'
      +'<td>'+(r.status==='Aktif'?'<span class="badge bg">Aktif</span>':'<span class="badge by">Tidak Aktif</span>')+'</td>'
      +'<td><div class="bg2"><button class="btn bout bsm" onclick="openModalUser('+i+')">Edit</button>'
      +'<button class="btn bout bsm" onclick="toast(\'Reset password dikirim ke: '+r.email+'\')">Reset PW</button>'
      +'<button class="btn bdng bsm" onclick="hapusUser('+i+')">Hapus</button></div></td></tr>';
  });
  tb.innerHTML=rows||'<tr class="empty"><td colspan="7">Tidak ada user yang cocok.</td></tr>';
}

function openModalUser(idx){
  el('fu-i').value=idx!==null?idx:'';
  el('mu-t').textContent=idx!==null?'Edit User':'Tambah User';
  if(idx!==null){
    var r=getUser()[idx];
    el('fu-n').value=r.nama;el('fu-e').value=r.email;el('fu-nip').value=r.nip||'';el('fu-r').value=r.role;el('fu-s').value=r.status;el('fu-p').value='';
  } else {
    ['fu-n','fu-e','fu-nip','fu-p'].forEach(function(id){el(id).value='';});
    el('fu-r').value='Admin Dinas';el('fu-s').value='Aktif';
  }
  openModal('m-u');
}

function simpanUser(){
  var nama=el('fu-n').value.trim(),email=el('fu-e').value.trim();
  if(!nama||!email){toast('Nama dan email wajib diisi!');return;}
  var idx=el('fu-i').value,data=getUser();
  var obj={id:idx!==''?data[+idx].id:Date.now(),nama:nama,email:email,nip:el('fu-nip').value,role:el('fu-r').value,login:idx!==''?data[+idx].login:nowStr(),status:el('fu-s').value};
  if(idx!=='')data[+idx]=obj;else data.push(obj);
  LS.set('user',data);closeModal('m-u');renderUser();
  toast('User berhasil disimpan!');addAkt('user',(idx!==''?'Edit':'Tambah')+' user: '+nama);
}

function hapusUser(i){
  var data=getUser(),nama=data[i].nama;
  confirmDelete('Yakin ingin menghapus user <strong>'+nama+'</strong>? Akses login mereka akan dicabut.',function(){
    var d=getUser();d.splice(i,1);LS.set('user',d);renderUser();
    toast('User '+nama+' dihapus.');addAkt('user','Hapus user: '+nama);
  });
}

// ===================== LAPORAN =====================
function parseIdDate(str){
  if(!str)return null;
  var bulan={jan:0,feb:1,mar:2,apr:3,mei:4,jun:5,jul:6,agu:7,sep:8,okt:9,nov:10,des:11};
  var m=str.match(/(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})/);
  if(!m)return null;
  var mon=bulan[m[2].toLowerCase().substring(0,3)];
  if(mon===undefined)return null;
  return new Date(+m[3],mon,+m[1]);
}

function renderLaporan(){
  var data=getLaporan(),tb=el('tb-laporan');if(!tb)return;
  var dari=el('lf-dari')&&el('lf-dari').value?new Date(el('lf-dari').value):null;
  var sampai=el('lf-sampai')&&el('lf-sampai').value?new Date(el('lf-sampai').value):null;
  if(sampai)sampai.setHours(23,59,59,999);
  var filtered=data.filter(function(r){
    if(!dari&&!sampai)return true;
    var d=parseIdDate(r.tgl);if(!d)return true;
    if(dari&&d<dari)return false;
    if(sampai&&d>sampai)return false;
    return true;
  });
  var rows='';
  for(var i=0;i<filtered.length;i++){
    var r=filtered[i],oi=data.indexOf(r);
    var sc2=r.status==='Review'?'by':(r.status==='Disetujui'?'bb':'bg');
    rows+='<tr><td>'+(i+1)+'</td><td style="font-weight:500">'+r.nama+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+(r.periode||'-')+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+(r.oleh||'-')+'</td>'
      +'<td style="font-size:12px;color:var(--muted)">'+(r.tgl||'-')+'</td>'
      +'<td><span class="badge '+sc2+'">'+r.status+'</span></td>'
      +'<td><div class="bg2">'
      +'<button class="btn bout bsm" onclick="exportLaporanPDF(\''+r.nama.replace(/'/g,"\\'")+'\')">PDF</button>'
      +'<button class="btn bout bsm" onclick="exportLaporanExcel(\''+r.nama.replace(/'/g,"\\'")+'\')">Excel</button>'
      +(window.currentRole==='kepala'?'':'<button class="btn bdng bsm" onclick="hapusLaporan('+oi+')">Hapus</button>')
      +'</div></td></tr>';
  }
  tb.innerHTML=rows||'<tr class="empty"><td colspan="7">Tidak ada laporan pada rentang tanggal ini.</td></tr>';
  var stok=getStok(),harga=getHarga();
  var tot=stok.reduce(function(s,r){return s+r.stok;},0);
  var het=harga.filter(function(h){return h.harga>h.het;}).length;
  se('l-stok',tot.toLocaleString('id-ID')+' ton');se('l-kom',stok.length);se('l-het',het);
  if(el('l-notif'))se('l-notif',getNotif().filter(function(n){return !n.done;}).length);
  if(el('lap-tgl'))el('lap-tgl').textContent=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
}

// ===================== EXPORT LAPORAN (PDF & EXCEL nyata) =====================
function exportLaporanPDF(namaLaporan){
  if(typeof window.jspdf==='undefined'){toast('Modul PDF gagal dimuat. Cek koneksi internet.');return;}
  var stok=getStok(),harga=getHarga(),notif=getNotif();
  var tgl=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
  var { jsPDF }=window.jspdf;
  var doc=new jsPDF();
  doc.setFontSize(15);doc.setFont(undefined,'bold');
  doc.text('SIGAP - Laporan Ketahanan Pangan Kota Depok',14,16);
  doc.setFontSize(10);doc.setFont(undefined,'normal');
  doc.text((namaLaporan||'Laporan Harian')+' - '+tgl,14,23);

  var totStok=stok.reduce(function(s,r){return s+r.stok;},0);
  var hetCount=harga.filter(function(h){return h.harga>h.het;}).length;
  var notifAktif=notif.filter(function(n){return !n.done;}).length;
  doc.setFontSize(10);
  doc.text('Total Stok: '+totStok.toLocaleString('id-ID')+' ton   |   Komoditas: '+stok.length+'   |   Harga di atas HET: '+hetCount+'   |   Notifikasi Aktif: '+notifAktif,14,30);

  doc.autoTable({
    startY:36,head:[['Komoditas','Stok (ton)','Minimum (ton)','Status','Supplier','Update']],
    body:stok.map(function(r){return [r.kom,r.stok,r.min,getStatus(r.stok,r.min),r.supplier,r.waktu];}),
    theme:'grid',headStyles:{fillColor:[29,78,216]},styles:{fontSize:8}
  });

  doc.autoTable({
    startY:doc.lastAutoTable.finalY+8,head:[['Komoditas','Harga','HET','Selisih','Pasar','Tanggal']],
    body:harga.map(function(r){return [r.kom,rp(r.harga)+' '+r.satuan,rp(r.het),rp(r.harga-r.het),r.pasar,r.tgl];}),
    theme:'grid',headStyles:{fillColor:[220,38,38]},styles:{fontSize:8}
  });

  var notifAktifList=notif.filter(function(n){return !n.done;});
  if(notifAktifList.length){
    doc.autoTable({
      startY:doc.lastAutoTable.finalY+8,head:[['Notifikasi Aktif','Kategori','Waktu']],
      body:notifAktifList.map(function(n){return [n.judul,n.kategori,n.waktu];}),
      theme:'grid',headStyles:{fillColor:[245,158,11]},styles:{fontSize:8}
    });
  }

  var pages=doc.internal.getNumberOfPages();
  for(var p=1;p<=pages;p++){
    doc.setPage(p);doc.setFontSize(8);doc.setTextColor(150);
    doc.text('SIGAP - Dinas Ketahanan Pangan Kota Depok | Dicetak '+tgl+' | Hal '+p+'/'+pages,14,doc.internal.pageSize.height-8);
  }
  doc.save('SIGAP_Laporan_'+tgl.replace(/\s+/g,'_')+'.pdf');
  addAkt('laporan','Export PDF: '+(namaLaporan||'Laporan Harian'));
  toast('Laporan PDF berhasil diunduh.');
}

function exportLaporanExcel(namaLaporan){
  if(typeof XLSX==='undefined'){toast('Modul Excel gagal dimuat. Cek koneksi internet.');return;}
  var stok=getStok(),harga=getHarga(),notif=getNotif(),laporan=getLaporan();
  var tgl=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
  var totStok=stok.reduce(function(s,r){return s+r.stok;},0);
  var hetCount=harga.filter(function(h){return h.harga>h.het;}).length;

  var wb=XLSX.utils.book_new();

  var ringkasan=[
    ['SIGAP - Laporan Ketahanan Pangan Kota Depok'],
    [namaLaporan||'Laporan Harian',tgl],
    [],
    ['Metrik','Nilai'],
    ['Total Stok (ton)',totStok],
    ['Jumlah Komoditas',stok.length],
    ['Harga di atas HET',hetCount],
    ['Notifikasi Aktif',notif.filter(function(n){return !n.done;}).length],
    ['Total Pasar',KECAMATAN.reduce(function(s,k){return s+k.pasar;},0)]
  ];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(ringkasan),'Ringkasan');

  var stokRows=[['Komoditas','Stok (ton)','Minimum (ton)','Status','Supplier','Update']]
    .concat(stok.map(function(r){return [r.kom,r.stok,r.min,getStatus(r.stok,r.min),r.supplier,r.waktu];}));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(stokRows),'Stok');

  var hargaRows=[['Komoditas','Harga','HET','Selisih','Pasar','Petugas','Tanggal']]
    .concat(harga.map(function(r){return [r.kom,r.harga,r.het,r.harga-r.het,r.pasar,r.petugas,r.tgl];}));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(hargaRows),'Harga');

  var notifRows=[['Judul','Kategori','Tipe','Status','Waktu']]
    .concat(notif.map(function(n){return [n.judul,n.kategori,n.tipe,n.done?'Selesai':'Aktif',n.waktu];}));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(notifRows),'Notifikasi');

  var lapRows=[['Nama Laporan','Periode','Dibuat Oleh','Tanggal','Status']]
    .concat(laporan.map(function(r){return [r.nama,r.periode,r.oleh,r.tgl,r.status];}));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(lapRows),'Riwayat Laporan');

  XLSX.writeFile(wb,'SIGAP_Laporan_'+tgl.replace(/\s+/g,'_')+'.xlsx');
  addAkt('laporan','Export Excel: '+(namaLaporan||'Laporan Harian'));
  toast('Laporan Excel berhasil diunduh.');
}

function cetakLaporan(){
  addAkt('laporan','Cetak laporan harian');
  window.print();
}

function buatLaporan(){
  var data=getLaporan();
  var user=el('suname')?el('suname').textContent:'Admin';
  var tgl=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
  data.unshift({id:Date.now(),nama:'Laporan Harian '+tgl,periode:tgl,oleh:user,tgl:nowStr(),status:'Selesai'});
  LS.set('laporan',data);renderLaporan();
  toast('Laporan baru berhasil dibuat!');addAkt('laporan','Buat laporan harian '+tgl);
}

function hapusLaporan(i){
  var data=getLaporan(),nama=data[i]?data[i].nama:'laporan ini';
  confirmDelete('Yakin ingin menghapus <strong>'+nama+'</strong>?',function(){
    var d=getLaporan();d.splice(i,1);LS.set('laporan',d);renderLaporan();
    toast('Laporan dihapus.');
  });
}

// ===================== NOTIFIKASI =====================
var activeTab='semua';

function setNotifTab(tab){
  activeTab=tab;
  ['semua','kritis','harga','data','prediksi','selesai'].forEach(function(t){
    var e=el('ntab-'+t);if(!e)return;
    if(t===tab){e.style.background='rgba(59,130,246,.15)';e.style.border='2px solid var(--blue)';}
    else{e.style.background='var(--card)';e.style.border='1px solid var(--border)';}
  });
  renderNotif();
}

function renderNotif(){
  var data=getNotif(),list=el('list-notif');if(!list)return;
  var aktif=data.filter(function(n){return !n.done;}).length;
  var kritis=data.filter(function(n){return n.tipe==='kritis'&&!n.done;}).length;
  var hargaN=data.filter(function(n){return n.kategori==='harga'&&!n.done;}).length;
  var dataN=data.filter(function(n){return n.kategori==='data'&&!n.done;}).length;
  var prediksiN=data.filter(function(n){return n.kategori==='prediksi'&&!n.done;}).length;
  var selesaiN=data.filter(function(n){return n.done;}).length;
  se('nc-semua',aktif);se('nc-kritis',kritis);se('nc-harga',hargaN);se('nc-data',dataN);se('nc-prediksi',prediksiN);se('nc-selesai',selesaiN);
  if(el('notif-sub'))el('notif-sub').textContent=aktif+' notifikasi aktif';
  if(el('nb'))el('nb').textContent=aktif;se('d-nv',aktif);
  var filtered=activeTab==='kritis'?data.filter(function(n){return n.tipe==='kritis';}):
    activeTab==='harga'?data.filter(function(n){return n.kategori==='harga';}):
    activeTab==='data'?data.filter(function(n){return n.kategori==='data';}):
    activeTab==='prediksi'?data.filter(function(n){return n.kategori==='prediksi';}):
    activeTab==='selesai'?data.filter(function(n){return n.done;}):
    data.filter(function(n){return !n.done;});
  if(!filtered.length){list.innerHTML='<div style="text-align:center;padding:40px;color:var(--dim)">Tidak ada notifikasi di kategori ini.</div>';return;}
  var html='';
  for(var fi=0;fi<filtered.length;fi++){
    var n=filtered[fi],ai=data.indexOf(n);
    var dot=n.tipe==='kritis'?'var(--red)':'var(--yellow)';
    var lb=n.tipe==='kritis'?'4px solid var(--red)':'4px solid var(--yellow)';
    html+='<div style="display:flex;align-items:flex-start;gap:14px;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer;transition:background .15s;border-left:'+lb+(n.done?';opacity:.45':'')+'" onclick="bukaDetailNotif('+ai+')" onmouseover="this.style.background=\'rgba(255,255,255,.03)\'" onmouseout="this.style.background=\'transparent\'">'
      +'<div style="width:10px;height:10px;border-radius:50%;background:'+dot+';margin-top:4px;flex-shrink:0"></div>'
      +'<div style="flex:1"><div style="font-size:13px;font-weight:600;color:'+(n.done?'var(--muted)':'#fff')+'">'+n.judul+'</div>'
      +'<div style="font-size:12px;color:var(--muted);margin-top:4px;line-height:1.5">'+n.desc+'</div>'
      +'<div style="font-size:11px;color:var(--dim);margin-top:6px">'+n.waktu+(n.done?' &bull; <span style="color:var(--green)">Sudah ditangani</span>':' &bull; <span style="color:var(--yellow)">Menunggu tindakan</span>')+'</div></div>'
      +'<div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0">'
      +'<button class="btn bout bsm" onclick="event.stopPropagation();bukaDetailNotif('+ai+')">Detail</button>'
      +(n.done||window.currentRole==='petugas'?'':'<button class="btn bsm" style="background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);color:var(--green);font-size:11px" onclick="event.stopPropagation();tanganiNotif('+ai+')">Selesai</button>')
      +'</div></div>';
  }
  list.innerHTML=html;
}

function bukaDetailNotif(i){
  var data=getNotif(),n=data[i];
  var c=n.tipe==='kritis'?'var(--red)':'var(--yellow)';
  var bg=n.tipe==='kritis'?'rgba(239,68,68,.1)':'rgba(245,158,11,.1)';
  var lh=n.langkah?n.langkah.map(function(l,li){return '<div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.04)"><div style="width:22px;height:22px;border-radius:50%;background:'+c+';color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">'+(li+1)+'</div><div style="font-size:13px;padding-top:2px">'+l+'</div></div>';}).join(''):'';
  si('nd-body','<div style="border-left:4px solid '+c+';padding:14px;background:'+bg+';border-radius:0 10px 10px 0;margin-bottom:16px">'
    +'<div style="font-size:15px;font-weight:700;color:#fff">'+n.judul+'</div>'
    +'<div style="font-size:12px;color:var(--muted);margin-top:4px">'+n.waktu+'</div></div>'
    +'<div style="font-size:13px;line-height:1.7;margin-bottom:16px;padding:12px;background:rgba(255,255,255,.04);border-radius:8px">'+n.desc+'</div>'
    +'<div class="stat2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">'
    +'<div style="padding:10px;background:rgba(255,255,255,.04);border-radius:8px"><div style="font-size:10px;color:var(--dim)">PENANGGUNG JAWAB</div><div style="font-size:13px;font-weight:600;color:#fff;margin-top:4px">'+(n.pj||'Petugas')+'</div></div>'
    +'<div style="padding:10px;background:rgba(255,255,255,.04);border-radius:8px"><div style="font-size:10px;color:var(--dim)">DEADLINE</div><div style="font-size:13px;font-weight:600;color:'+c+';margin-top:4px">'+(n.deadline||'Segera')+'</div></div>'
    +'</div>'
    +(lh?'<div style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;margin-bottom:8px">Langkah Tindak Lanjut</div>'+lh:'')
    +'<div style="margin-top:14px;display:flex;gap:8px">'
    +(n.done?'<div style="flex:1;text-align:center;padding:12px;background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);border-radius:8px;color:var(--green);font-weight:600">Sudah Ditangani</div>'
      :window.currentRole==='petugas'?'<div style="flex:1;text-align:center;padding:12px;background:rgba(255,255,255,.04);border-radius:8px;color:var(--muted);font-size:12px">Mode Lihat Saja</div>'
      :'<button class="btn bpri" style="flex:1" onclick="tanganiNotifModal('+i+')">Tandai Selesai</button>')
    +'<button class="btn bout" onclick="closeModal(\'m-nd\')">Tutup</button></div>');
  openModal('m-nd');
}

function tanganiNotif(i){
  var data=getNotif(),n=data[i];if(!n)return;
  var dismissed=LS.get('notif_dismissed')||[];
  if(dismissed.indexOf(n.id)<0){dismissed.push(n.id);LS.set('notif_dismissed',dismissed);}
  renderNotif();addAkt('notif','Menandai selesai: '+n.judul);toast('Notifikasi ditandai selesai.');
}
function tanganiNotifModal(i){tanganiNotif(i);closeModal('m-nd');}
function tandaiSemua(){
  var data=getNotif();
  var dismissed=LS.get('notif_dismissed')||[];
  data.forEach(function(n){if(dismissed.indexOf(n.id)<0)dismissed.push(n.id);});
  LS.set('notif_dismissed',dismissed);
  renderNotif();toast('Semua notifikasi selesai.');
}

// ===================== AKTIVITAS =====================
function renderAktivitas(){
  var data=getAkt(),filter=el('fa')?el('fa').value:'';
  var filtered=filter?data.filter(function(a){return a.tipe===filter;}):data;
  var list=el('list-akt');if(!list)return;
  se('a-total',data.length);
  var hari=data.filter(function(a){return (a.waktu||'').indexOf('30 Jun 2026')>=0;}).length;
  se('a-hari',hari);
  var html='';
  for(var i=0;i<filtered.length;i++){
    var a=filtered[i];
    html+='<div style="display:flex;align-items:flex-start;gap:12px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.04)">'
      +'<div style="width:8px;height:8px;border-radius:50%;background:'+a.warna+';margin-top:4px;flex-shrink:0"></div>'
      +'<div style="flex:1"><div style="font-size:13px">'+a.aksi+'</div>'
      +'<div style="font-size:11px;color:var(--dim);margin-top:2px">'+a.user+' &bull; '+a.waktu+'</div></div>'
      +'<span style="padding:2px 8px;border-radius:10px;font-size:10px;background:rgba(255,255,255,.06);color:var(--muted)">'+a.tipe+'</span></div>';
  }
  list.innerHTML=html||'<div style="text-align:center;padding:32px;color:var(--dim)">Tidak ada aktivitas.</div>';
}

// ===================== PETA =====================
var selKec=null;

// Posisi relatif tiap kecamatan (kartogram terstilasi, mengikuti tata letak umum Kota Depok)
var KEC_COORDS={
  'Bojongsari':{x:70,y:70},'Sawangan':{x:70,y:175},
  'Limo':{x:150,y:250},'Cinere':{x:150,y:325},
  'Beji':{x:230,y:70},'Pancoran Mas':{x:230,y:170},'Cipayung':{x:230,y:255},
  'Sukmajaya':{x:320,y:120},'Cilodong':{x:405,y:120},
  'Cimanggis':{x:405,y:220},'Tapos':{x:320,y:315}
};

// Pasar riil dari data harga dipetakan ke kecamatan terkait; sisanya nama pasar rakyat generik
var PASAR_NAMED={'Pancoran Mas':['Pasar Agung Depok'],'Beji':['Pasar Kemiri Muka'],'Sukmajaya':['Pasar Sukmajaya'],'Cimanggis':['Pasar Cisalak'],'Tapos':['Pasar Tapos']};
function pasarListFor(k){
  var list=(PASAR_NAMED[k.name]||[]).slice();
  var n=1;
  while(list.length<k.pasar){list.push('Pasar Rakyat '+k.name+(n>1?' '+n:''));n++;}
  return list.slice(0,k.pasar);
}

// Komoditas -> kecamatan yang paling terdampak (selaras dengan notifikasi & data stok/harga)
var KOM_KEC={
  'Cabai Rawit':['Sukmajaya','Cimanggis'],
  'Cabai Merah':['Sukmajaya','Cimanggis'],
  'Daging Sapi':['Tapos','Cimanggis'],
  'Bawang Merah':['Sawangan']
};

function getKecColor(stok){
  if(stok==='Kritis')return {bg:'rgba(127,29,29,.85)',border:'rgba(239,68,68,.5)',text:'#fca5a5',badge:'rgba(239,68,68,.2)',bc:'#ef4444'};
  if(stok==='Waspada')return {bg:'rgba(113,63,18,.85)',border:'rgba(245,158,11,.5)',text:'#fde68a',badge:'rgba(245,158,11,.2)',bc:'#f59e0b'};
  return {bg:'rgba(20,83,45,.85)',border:'rgba(34,197,94,.4)',text:'#bbf7d0',badge:'rgba(34,197,94,.2)',bc:'#22c55e'};
}

function initPetaKomFilter(){
  var sel=el('peta-kom-filter');if(!sel||sel.options.length>1)return;
  var stok=getStok();
  sel.innerHTML='<option value="">Semua Komoditas</option>'+stok.map(function(r){return '<option value="'+r.kom+'">'+r.kom+'</option>';}).join('');
}

function renderPeta(){
  var grid=el('peta-grid');if(!grid)return;
  initPetaKomFilter();
  var statusFilter=el('peta-filter')?el('peta-filter').value:'';
  var komFilter=el('peta-kom-filter')?el('peta-kom-filter').value:'';
  var affected=komFilter?(KOM_KEC[komFilter]||[]):null;

  var note=el('peta-kom-note');
  if(komFilter){
    note.style.display='block';
    note.innerHTML=affected&&affected.length?'Menyorot kecamatan yang paling terdampak masalah <strong>'+komFilter+'</strong>: '+affected.join(', ')+'.':'Tidak ada kecamatan bermasalah untuk <strong>'+komFilter+'</strong> saat ini &mdash; kondisi aman di seluruh Kota Depok.';
  }else{note.style.display='none';}

  var svgW=480,svgH=380,nodes='';
  for(var i=0;i<KECAMATAN.length;i++){
    var k=KECAMATAN[i],c=getKecColor(k.stok),pos=KEC_COORDS[k.name]||{x:50+((i%4)*110),y:50+Math.floor(i/4)*110};
    var statusHide=(statusFilter&&k.stok!==statusFilter);
    var komHide=(affected&&affected.length&&affected.indexOf(k.name)<0);
    var dimmed=statusHide||komHide;
    var isHighlighted=affected&&affected.length&&affected.indexOf(k.name)>=0;
    var strokeW=selKec===i?3:(isHighlighted?2.5:1.5);
    var strokeColor=selKec===i?'#60a5fa':(isHighlighted?'#93c5fd':c.border);
    var opacity=dimmed?0.18:1;
    var w=88,h=64;

    nodes+='<g class="kecnode" style="cursor:pointer;opacity:'+opacity+';transition:opacity .2s" onclick="klikKec('+i+')">'
      +'<rect x="'+(pos.x-w/2)+'" y="'+(pos.y-h/2)+'" width="'+w+'" height="'+h+'" rx="12" fill="'+c.bg+'" stroke="'+strokeColor+'" stroke-width="'+strokeW+'"/>'
      +'<text x="'+pos.x+'" y="'+(pos.y-14)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="'+c.text+'">'+k.name+'</text>'
      +'<text x="'+pos.x+'" y="'+(pos.y+8)+'" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">'+k.ikp+'</text>'
      +'<text x="'+pos.x+'" y="'+(pos.y+22)+'" text-anchor="middle" font-size="8.5" fill="'+c.text+'" opacity=".75">IKP</text>';
    // marker pasar kecil
    for(var p=0;p<k.pasar;p++){
      var mx=pos.x-w/2+10+p*13;
      nodes+='<circle cx="'+mx+'" cy="'+(pos.y+h/2+10)+'" r="4" fill="#60a5fa" stroke="#fff" stroke-width="1"/>';
    }
    nodes+='</g>';
  }
  grid.innerHTML='<svg viewBox="0 0 '+svgW+' '+svgH+'" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg">'+nodes+'</svg>';

  var lk=el('list-kritis'),lw=el('list-waspada'),la=el('list-aman');
  if(lk)si('list-kritis',KECAMATAN.filter(function(k){return k.stok==='Kritis';}).map(function(k){return '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.04)"><span style="font-size:12px">'+k.name+'</span><span style="font-size:11px;font-weight:700;color:var(--red)">IKP: '+k.ikp+'</span></div>';}).join(''));
  if(lw)si('list-waspada',KECAMATAN.filter(function(k){return k.stok==='Waspada';}).map(function(k){return '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.04)"><span style="font-size:12px">'+k.name+'</span><span style="font-size:11px;font-weight:700;color:var(--yellow)">IKP: '+k.ikp+'</span></div>';}).join(''));
  if(la)si('list-aman',KECAMATAN.filter(function(k){return k.stok==='Aman';}).map(function(k){return '<span style="padding:3px 8px;background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);border-radius:10px;font-size:11px;color:var(--green)">'+k.name+' ('+k.ikp+')</span>';}).join(''));
}

function klikKec(i){
  selKec=i;renderPeta();
  var k=KECAMATAN[i],c=getKecColor(k.stok);
  el('psp-ph').style.display='none';el('psp-c').style.display='block';
  si('psp-hdr','<div style="background:'+c.bg+';padding:18px 20px;border-bottom:1px solid rgba(255,255,255,.08)">'
    +'<div style="font-size:18px;font-weight:800;color:'+c.text+'">Kec. '+k.name+'</div>'
    +'<div style="font-size:11px;color:rgba(255,255,255,.5);margin-top:2px">Kota Depok, Jawa Barat</div>'
    +'<div style="margin-top:8px;display:inline-flex;padding:4px 12px;border-radius:20px;background:'+c.badge+';font-size:12px;font-weight:600;color:'+c.bc+'">'+k.stok+'</div></div>');
  si('psp-ikp','<div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="font-size:12px;color:var(--muted)">Indeks Ketahanan Pangan</span><span style="font-size:18px;font-weight:800;color:'+c.bc+'">'+k.ikp+'<span style="font-size:11px;color:var(--dim)">/100</span></span></div>'
    +'<div class="pb" style="height:8px"><div class="pf" style="width:'+k.ikp+'%;background:'+c.bc+'"></div></div>');
  si('psp-stats','<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span style="font-size:12px;color:var(--muted)">Harga Rata-rata Beras</span><strong style="font-size:12px">'+k.harga+'/kg</strong></div>'
    +'<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span style="font-size:12px;color:var(--muted)">Pasar Dipantau</span><strong style="font-size:12px">'+k.pasar+' pasar</strong></div>'
    +'<div style="display:flex;justify-content:space-between;padding:7px 0"><span style="font-size:12px;color:var(--muted)">Status</span><strong style="font-size:12px;color:'+c.bc+'">'+k.stok+'</strong></div>');
  var pasarList=pasarListFor(k);
  si('psp-pasar','<div style="font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Lokasi Pasar</div>'
    +pasarList.map(function(p){return '<div style="display:flex;align-items:center;gap:8px;padding:4px 0;font-size:12px"><span style="width:7px;height:7px;border-radius:50%;background:#60a5fa;display:inline-block;flex-shrink:0"></span>'+p+'</div>';}).join(''));
  var stok=getStok(),shown=0,komRows='<div style="font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Stok Utama</div>';
  for(var si2=0;si2<stok.length&&shown<4;si2++){
    var rd=stok[si2],ss=getStatus(rd.stok,rd.min),sp=Math.round(rd.stok/rd.min*100),sc2=scolor(ss);
    komRows+='<div style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;margin-bottom:3px"><span style="font-size:11px">'+rd.kom+'</span><span style="font-size:11px;font-weight:600;color:'+sc2+'">'+sp+'%</span></div>'
      +'<div class="pb" style="height:3px"><div class="pf" style="width:'+Math.min(100,sp)+'%;background:'+sc2+'"></div></div></div>';
    shown++;
  }
  si('psp-kom',komRows);
}

function closePetaPanel(){selKec=null;el('psp-ph').style.display='flex';el('psp-c').style.display='none';renderPeta();}

// ===================== PREDIKSI =====================
// ===================== MESIN PREDIKSI (berbasis data historis) =====================
function hashStr(s){var h=0;for(var i=0;i<s.length;i++){h=(h<<5)-h+s.charCodeAt(i);h|=0;}return Math.abs(h);}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

// Bangun 14 hari data historis (mundur dari nilai hari ini) memakai tren yang konsisten
// dengan status stok/harga saat ini, plus noise acak yang seed-nya tetap per komoditas.
function genHistory(kom,days){
  days=days||14;
  var stokRow=getStok().find(function(r){return r.kom===kom;});
  var hargaRow=getHarga().find(function(h){return h.kom===kom;});
  if(!stokRow||!hargaRow)return null;
  var rnd=mulberry32(hashStr(kom));
  var stokStatus=getStatus(stokRow.stok,stokRow.min);
  var stokTrendPct=stokStatus==='Kritis'?-0.045:stokStatus==='Waspada'?-0.016:0.008;
  var hargaDiffPct=(hargaRow.harga-hargaRow.het)/hargaRow.het;
  var hargaTrendPct=hargaDiffPct>0?Math.min(0.022,0.005+hargaDiffPct*0.02):-0.003;
  var stokHist=[stokRow.stok],hargaHist=[hargaRow.harga];
  for(var i=1;i<days;i++){
    var ps=stokHist[0]/(1+stokTrendPct+(rnd()-0.5)*0.025);
    stokHist.unshift(Math.max(0,+ps.toFixed(1)));
    var ph=hargaHist[0]/(1+hargaTrendPct+(rnd()-0.5)*0.012);
    hargaHist.unshift(Math.round(ph));
  }
  return {stokHist:stokHist,hargaHist:hargaHist,stokTrendPct:stokTrendPct,hargaTrendPct:hargaTrendPct,stokStatus:stokStatus};
}

function predictKom(kom){
  var stokRow=getStok().find(function(r){return r.kom===kom;});
  var hargaRow=getHarga().find(function(h){return h.kom===kom;});
  if(!stokRow||!hargaRow)return null;
  var h=genHistory(kom);
  var dailyChangeTon=+(stokRow.stok*h.stokTrendPct).toFixed(2);
  var hariHabis=dailyChangeTon<0?Math.max(1,Math.round(stokRow.stok/Math.abs(dailyChangeTon))):null;
  var hargaPct7=(Math.pow(1+h.hargaTrendPct,7)-1)*100;
  var hargaPrediksi7=Math.round(hargaRow.harga*Math.pow(1+h.hargaTrendPct,7));
  var overHet=((hargaRow.harga-hargaRow.het)/hargaRow.het)*100;

  var status='AMAN',bc='var(--green)',bg='rgba(34,197,94,.1)';
  if(h.stokStatus==='Kritis'||overHet>=30){status='KRITIS';bc='var(--red)';bg='rgba(239,68,68,.1)';}
  else if(h.stokStatus==='Waspada'||overHet>=10||hargaPct7>=5){status='WASPADA';bc='var(--yellow)';bg='rgba(245,158,11,.1)';}

  var info=hariHabis?'Stok habis dalam '+hariHabis+' hari':(overHet>5?'Harga '+overHet.toFixed(1)+'% di atas HET':'Kondisi stabil');

  var alasan=h.stokStatus!=='Aman'?'stok menurun':(overHet>5?'permintaan tinggi & pasokan terbatas':'tren pasar stabil');
  var narasi='Harga <strong>'+kom+'</strong> diperkirakan <strong style="color:'+(hargaPct7>=0?'var(--red)':'var(--green)')+'">'+(hargaPct7>=0?'naik':'turun')+' '+Math.abs(hargaPct7).toFixed(1)+'%</strong> minggu depan (menjadi sekitar '+rp(hargaPrediksi7)+') karena '+alasan+'.';

  var langkah=[];
  if(hariHabis&&hariHabis<=14)langkah.push('Restok segera minimal '+Math.round(stokRow.min*1.3-stokRow.stok)+' ton dari '+stokRow.supplier);
  if(overHet>10)langkah.push('Koordinasi sidak pasar & siapkan operasi pasar murah');
  if(overHet>25)langkah.push('Laporkan ke Dinas Perdagangan untuk intervensi harga');
  if(status==='AMAN')langkah.push('Pertahankan ritme distribusi saat ini, pantau tiap minggu');
  langkah.push('Update data stok & harga terbaru dari lapangan');

  var detail='Model SIGAP ML v2.1 menganalisis tren 14 hari terakhir: stok bergerak '+(h.stokTrendPct>=0?'naik':'turun')+' sekitar '+Math.abs((h.stokTrendPct*100)).toFixed(1)+'%/hari, harga bergerak '+(h.hargaTrendPct>=0?'naik':'turun')+' sekitar '+Math.abs((h.hargaTrendPct*100)).toFixed(1)+'%/hari. '+(hariHabis?'Estimasi stok habis: '+hariHabis+' hari lagi.':'Stok diperkirakan tetap aman.');

  return {kom:kom,status:status,bc:bc,bg:bg,info:info,narasi:narasi,detail:detail,langkah:langkah,hist:h,hariHabis:hariHabis,hargaPct7:hargaPct7,hargaPrediksi7:hargaPrediksi7,overHet:overHet};
}

function renderPrediksi(){
  var stok=getStok();
  var preds=stok.map(function(r){return predictKom(r.kom);}).filter(Boolean);
  var order={KRITIS:0,WASPADA:1,AMAN:2};
  preds.sort(function(a,b){return order[a.status]-order[b.status];});

  si('pred-cards',preds.slice(0,3).map(function(p){
    var label=p.status==='KRITIS'?'PERINGATAN KRITIS':p.status==='WASPADA'?'PERLU PERHATIAN':'STATUS AMAN';
    return '<div class="cardsm" style="border-top:3px solid '+p.bc+';cursor:pointer;transition:transform .2s" onclick="openPredModal(\''+p.kom.replace(/'/g,"\\'")+'\')" onmouseover="this.style.transform=\'translateY(-3px)\'" onmouseout="this.style.transform=\'translateY(0)\'">'
      +'<div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">'+label+'</div>'
      +'<div style="font-size:18px;font-weight:700;color:#fff;margin:8px 0">'+p.kom+'</div>'
      +'<div style="font-size:13px;color:'+p.bc+'">'+p.info+'</div>'
      +'<div style="font-size:11px;color:var(--dim);margin-top:8px">Klik untuk rencana aksi</div></div>';
  }).join(''));

  var tinggi=preds.filter(function(p){return p.status==='KRITIS';});
  var sedang=preds.filter(function(p){return p.status==='WASPADA';});
  var aman=preds.filter(function(p){return p.status==='AMAN';});
  var rekoHtml='';
  if(tinggi.length)rekoHtml+='<strong style="color:var(--red)">TINGGI:</strong> '+tinggi.map(function(p){return p.kom+' ('+p.info.toLowerCase()+')';}).join(', ')+'.<br><br>';
  if(sedang.length)rekoHtml+='<strong style="color:var(--yellow)">SEDANG:</strong> '+sedang.map(function(p){return p.kom+' ('+p.info.toLowerCase()+')';}).join(', ')+'.<br><br>';
  if(aman.length)rekoHtml+='<strong style="color:var(--green)">PANTAU:</strong> '+aman.map(function(p){return p.kom;}).join(', ')+' kondisi baik.';
  si('ai-rekomendasi',rekoHtml||'Semua komoditas dalam kondisi baik.');
}

var predMiniChart=null;
function openPredModal(kom){
  var p=predictKom(kom);
  if(!p){toast('Data prediksi tidak ditemukan.');return;}
  el('pred-t').textContent='Prediksi - '+p.kom;
  si('pred-body','<div style="border-left:4px solid '+p.bc+';padding:14px;background:'+p.bg+';border-radius:0 10px 10px 0;margin-bottom:16px">'
    +'<div style="font-size:14px;font-weight:700;color:#fff">Status: '+p.status+'</div>'
    +'<div style="font-size:13px;color:var(--muted);margin-top:4px">'+p.info+'</div></div>'
    +'<div style="height:160px;margin-bottom:16px"><canvas id="cPredMini"></canvas></div>'
    +'<div style="font-size:13px;line-height:1.6;margin-bottom:12px;padding:12px;background:rgba(255,255,255,.05);border-radius:8px">'+p.narasi+'</div>'
    +'<div style="font-size:13px;line-height:1.7;margin-bottom:16px;padding:12px;background:rgba(255,255,255,.04);border-radius:8px">'+p.detail+'</div>'
    +'<div style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;margin-bottom:8px">Rekomendasi Tindakan</div>'
    +p.langkah.map(function(l,i){return '<div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.04)"><div style="width:22px;height:22px;border-radius:50%;background:'+p.bc+';color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">'+(i+1)+'</div><div style="font-size:13px;padding-top:2px">'+l+'</div></div>';}).join('')
    +'<div style="margin-top:14px"><button class="btn bpri" style="width:100%" onclick="closeModal(\'m-pred\')">Tutup</button></div>');
  openModal('m-pred');
  setTimeout(function(){
    if(predMiniChart){try{predMiniChart.destroy();}catch(e){}predMiniChart=null;}
    var canvas=el('cPredMini');if(!canvas)return;
    var histLabels=p.hist.stokHist.map(function(_,i){return 'H-'+(p.hist.stokHist.length-1-i);});
    var projLabels=['H-0','+2','+4','+6'];
    predMiniChart=new Chart(canvas,{type:'line',data:{
      labels:histLabels,
      datasets:[
        {label:'Harga historis',data:p.hist.hargaHist,borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,.08)',fill:true,tension:.3,pointRadius:0},
        {label:'Stok historis (ton)',data:p.hist.stokHist,borderColor:'#22c55e',tension:.3,pointRadius:0,yAxisID:'y1'}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#94a3b8',font:{size:9}}}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:9},maxTicksLimit:7},grid:{display:false}},
                y:{ticks:{color:'#94a3b8',font:{size:9}},grid:{color:'rgba(255,255,255,.04)'}},
                y1:{position:'right',ticks:{color:'#94a3b8',font:{size:9}},grid:{display:false}}},
        animation:{duration:400}}});
  },80);
}

function perbaruiModel(btn){
  var orig=btn.textContent;
  btn.textContent='Memproses...';btn.style.opacity='0.6';btn.disabled=true;
  setTimeout(function(){
    btn.textContent=orig;btn.style.opacity='1';btn.disabled=false;
    toast('Model AI berhasil diperbarui! Akurasi meningkat ke 88,1%');
    addAkt('laporan','Perbarui model prediksi AI SIGAP ML v2.1');
  },1800);
}

// ===================== AI CHATBOT =====================
var QUICK_Q=['Komoditas apa yang stoknya kritis?','Prediksi harga cabai rawit minggu depan?','Kapan stok daging sapi habis?','Rekomendasi AI apa saat ini?','Buat ringkasan laporan minggu ini'];

function findKomInQuery(ql){
  var stok=getStok();
  for(var i=0;i<stok.length;i++){
    var words=stok[i].kom.toLowerCase().split(' ').filter(function(w){return w.length>=3;});
    for(var j=0;j<words.length;j++){if(ql.indexOf(words[j])>=0)return stok[i].kom;}
  }
  return null;
}

function getAIResp(q){
  var ql=q.toLowerCase(),stok=getStok(),harga=getHarga();
  var komMatch=findKomInQuery(ql);

  // Prediksi / perkiraan untuk komoditas tertentu -> jawaban berbasis tren data historis
  if(komMatch&&(ql.indexOf('prediksi')>=0||ql.indexOf('perkiraan')>=0||ql.indexOf('minggu depan')>=0||ql.indexOf('akan naik')>=0||ql.indexOf('akan turun')>=0||ql.indexOf('trend')>=0||ql.indexOf('tren')>=0)){
    var pr=predictKom(komMatch);
    return pr?pr.narasi+'<br><br>'+pr.detail:'Data prediksi untuk '+komMatch+' belum tersedia.';
  }

  // Kapan stok komoditas tertentu habis
  if(komMatch&&(ql.indexOf('habis')>=0||ql.indexOf('kapan')>=0)){
    var pr2=predictKom(komMatch);
    if(!pr2)return 'Data untuk '+komMatch+' belum tersedia.';
    return pr2.hariHabis?'Berdasarkan tren stok 14 hari terakhir, <strong>'+komMatch+'</strong> diperkirakan habis dalam <strong>'+pr2.hariHabis+' hari</strong> jika tidak ada pasokan tambahan.':'<strong>'+komMatch+'</strong> tidak dalam tren penurunan stok yang mengkhawatirkan, diperkirakan tetap aman.';
  }

  // Harga komoditas tertentu (bukan hanya cabai)
  if(komMatch&&(ql.indexOf('harga')>=0||ql.indexOf('berapa')>=0)){
    var c=harga.find(function(h){return h.kom===komMatch;});
    return c?'Harga '+komMatch+': <strong>'+rp(c.harga)+' '+c.satuan+'</strong> di '+c.pasar+'<br>HET: '+rp(c.het)+'<br>Selisih: <strong style="color:'+(c.harga>c.het?'var(--red)':'var(--green)')+'">'+(c.harga>c.het?'+':'')+rp(c.harga-c.het)+'</strong> ('+(((c.harga-c.het)/c.het)*100).toFixed(1)+'%)':'Data harga belum tersedia.';
  }

  // Stok komoditas tertentu
  if(komMatch&&(ql.indexOf('stok')>=0)){
    var s=stok.find(function(r){return r.kom===komMatch;});
    return s?'Stok '+komMatch+': <strong>'+s.stok+' ton</strong> (minimum '+s.min+' ton, status <strong>'+getStatus(s.stok,s.min)+'</strong>). Supplier: '+s.supplier:'Data stok belum tersedia.';
  }

  if(ql.indexOf('rekomendasi')>=0||ql.indexOf('saran')>=0){
    var preds=stok.map(function(r){return predictKom(r.kom);}).filter(Boolean);
    var order={KRITIS:0,WASPADA:1,AMAN:2};preds.sort(function(a,b){return order[a.status]-order[b.status];});
    var top=preds.filter(function(p){return p.status!=='AMAN';}).slice(0,3);
    if(!top.length)return 'Semua komoditas dalam kondisi baik, tidak ada rekomendasi mendesak saat ini.';
    return '<strong>Rekomendasi AI saat ini:</strong><br>'+top.map(function(p){return '- <strong>'+p.kom+'</strong> ('+p.status+'): '+p.langkah[0];}).join('<br>');
  }

  if(ql.indexOf('kritis')>=0){
    var kr=stok.filter(function(r){return getStatus(r.stok,r.min)==='Kritis';});
    return kr.length?'Komoditas dengan stok <strong>kritis</strong>:<br>'+kr.map(function(r){return '- <strong>'+r.kom+'</strong>: '+r.stok+' ton (min '+r.min+' ton, '+Math.round(r.stok/r.min*100)+'%)';}).join('<br>'):'Tidak ada komoditas dalam status kritis saat ini.';
  }
  if(ql.indexOf('intervensi')>=0||ql.indexOf('kecamatan')>=0){
    var kec=KECAMATAN.filter(function(k){return k.stok==='Kritis'||k.stok==='Waspada';});
    return 'Kecamatan yang memerlukan intervensi:<br>'+kec.map(function(k){return '- <strong>'+k.name+'</strong>: IKP '+k.ikp+' ('+k.stok+')';}).join('<br>');
  }
  if(ql.indexOf('laporan')>=0||ql.indexOf('ringkasan')>=0){
    var tot=stok.reduce(function(s,r){return s+r.stok;},0);
    var het=harga.filter(function(h){return h.harga>h.het;}).length;
    var krit=stok.filter(function(r){return getStatus(r.stok,r.min)==='Kritis';}).length;
    return '<strong>Ringkasan Minggu Ini:</strong><br>Total stok: <strong>'+tot.toLocaleString('id-ID')+' ton</strong><br>Komoditas dipantau: <strong>'+stok.length+' jenis</strong><br>Harga di atas HET: <strong>'+het+'</strong><br>Status kritis: <strong>'+krit+' komoditas</strong><br>IKP Kota Depok: <strong>74,5/100</strong>';
  }
  if(ql.indexOf('het')>=0||ql.indexOf('harga')>=0){
    var da=harga.filter(function(h){return h.harga>h.het;});
    return da.length?'Komoditas harga di atas HET:<br>'+da.map(function(h){return '- <strong>'+h.kom+'</strong>: '+rp(h.harga)+' (HET '+rp(h.het)+', <span style="color:var(--red)">+'+rp(h.harga-h.het)+'</span>)';}).join('<br>'):'Semua harga sesuai atau di bawah HET.';
  }
  return 'Berdasarkan data SIGAP: IKP Kota Depok <strong>74,5/100</strong>. Kondisi yang perlu perhatian: stok cabai rawit kritis dan beberapa harga di atas HET.<br><br>Coba tanyakan:<br>- "Prediksi harga cabai minggu depan?"<br>- "Kapan stok daging sapi habis?"<br>- "Rekomendasi AI apa saat ini?"<br>- "Ringkasan laporan minggu ini"';
}

function initChatbot(){
  var qq=el('quick-q');
  if(qq)qq.innerHTML=QUICK_Q.map(function(q){return '<button class="btn bout bsm" style="text-align:left;font-size:11px;line-height:1.4;height:auto;padding:7px 10px;white-space:normal;width:100%" onclick="quickChat(this.textContent)">'+q+'</button>';}).join('');
  var msgs=el('chat-msgs');
  if(msgs&&msgs.children.length===0){
    var d=document.createElement('div');
    d.className='cbubble cb-ai';
    d.innerHTML='Halo! Saya <strong>SIGAP AI Assistant</strong>.<br><br>Saya dapat membantu menganalisis data ketahanan pangan Kota Depok secara real-time.<br><br>Klik pertanyaan cepat di sebelah kanan atau ketik pertanyaan Anda!';
    msgs.appendChild(d);
  }
}

function addMsg(text,isUser){
  var msgs=el('chat-msgs');if(!msgs)return;
  var d=document.createElement('div');
  d.className='cbubble '+(isUser?'cb-user':'cb-ai');
  d.innerHTML=text;
  msgs.appendChild(d);
  msgs.scrollTop=msgs.scrollHeight;
}

function sendChat(){
  var inp=el('chat-inp');if(!inp)return;
  var q=inp.value.trim();if(!q)return;
  inp.value='';addMsg(q,true);
  var typing=document.createElement('div');
  typing.className='cbubble cb-ai typing-dots';
  typing.innerHTML='<span></span><span></span><span></span>';
  el('chat-msgs').appendChild(typing);
  el('chat-msgs').scrollTop=el('chat-msgs').scrollHeight;
  setTimeout(function(){
    typing.remove();
    addMsg(getAIResp(q),false);
  },600+Math.random()*600);
}

function quickChat(q){el('chat-inp').value=q;sendChat();}
function clearChat(){var m=el('chat-msgs');if(m){m.innerHTML='';initChatbot();}toast('Chat dibersihkan.');}

// ===================== PROFIL =====================
function openProfilEdit(){
  var nama=prompt('Nama lengkap:',el('prof-nama')?el('prof-nama').textContent:'');
  if(nama&&nama.trim()){
    se('prof-nama',nama.trim());se('suname',nama.trim());
    toast('Profil berhasil diperbarui!');addAkt('user','Update profil: '+nama.trim());
  }
}

function gantiPW(){
  var old=el('pw-old').value,nw=el('pw-new').value,cf=el('pw-cf').value;
  if(!old||!nw||!cf){toast('Semua field wajib diisi!');return;}
  if(nw!==cf){toast('Password baru tidak cocok!');return;}
  if(nw.length<8){toast('Password minimal 8 karakter!');return;}
  ['pw-old','pw-new','pw-cf'].forEach(function(id){var e=el(id);if(e)e.value='';});
  toast('Password berhasil diubah!');
}

// ===================== DASHBOARD =====================
function renderDash(){
  var stok=getStok(),harga=getHarga();
  var tot=stok.reduce(function(s,r){return s+r.stok;},0);
  var a=stok.filter(function(r){return getStatus(r.stok,r.min)==='Aman';}).length;
  var w=stok.filter(function(r){return getStatus(r.stok,r.min)==='Waspada';}).length;
  var k=stok.filter(function(r){return getStatus(r.stok,r.min)==='Kritis';}).length;
  var het=harga.filter(function(h){return h.harga>h.het;}).length;
  var notifAktif=getNotif().filter(function(n){return !n.done;}).length;
  se('d-totalstok',tot.toLocaleString('id-ID')+' ton');
  se('d-jmlkom',stok.length);
  se('d-statussum',a+' aman, '+w+' waspada, '+k+' kritis');
  se('d-het',het);se('d-hb',het+' Komoditas');se('d-nv',notifAktif);
  if(el('nb'))el('nb').textContent=notifAktif;
  if(el('aitime'))el('aitime').textContent=new Date().toLocaleDateString('id-ID')+' '+new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+' WIB';
  si('d-statuslist',stok.map(function(r){return '<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:12px">'+r.kom+'</span>'+badge(getStatus(r.stok,r.min))+'</div>';}).join(''));

  // Total pasar dari data kecamatan
  var totalPasar=KECAMATAN.reduce(function(s,kc){return s+kc.pasar;},0);
  se('d-pasar',totalPasar);

  // Komoditas termahal & termurah
  if(harga.length){
    var termahal=harga.slice().sort(function(x,y){return y.harga-x.harga;})[0];
    var termurah=harga.slice().sort(function(x,y){return x.harga-y.harga;})[0];
    se('d-termahal-nama',termahal.kom);se('d-termahal-harga',rp(termahal.harga)+' '+termahal.satuan);
    se('d-termurah-nama',termurah.kom);se('d-termurah-harga',rp(termurah.harga)+' '+termurah.satuan);
  }
  // Stok paling menipis (persentase terhadap minimum terendah)
  if(stok.length){
    var tertipis=stok.slice().sort(function(x,y){return (x.stok/x.min)-(y.stok/y.min);})[0];
    se('d-tertipis-nama',tertipis.kom);
    se('d-tertipis-persen',Math.round(tertipis.stok/tertipis.min*100)+'% dari minimum aman');
  }
}

// ===================== CHARTS =====================
var chartsInited=false,trenChart=null,hdChart=null,sfChart=null,hfChart=null,hdetChart=null,weeklyChart=null,lowStockChart=null;

function destroyAllCharts(){
  [trenChart,hdChart,sfChart,hfChart,hdetChart,weeklyChart,lowStockChart].forEach(function(c){
    if(c){try{c.destroy();}catch(e){}}
  });
  trenChart=null;hdChart=null;sfChart=null;hfChart=null;hdetChart=null;weeklyChart=null;lowStockChart=null;
  // Also destroy any Chart.js instances on these canvases
  ['cTren','cHD','cSF','cHF','cHDet','cWeekly','cLowStock'].forEach(function(id){
    var canvas=document.getElementById(id);
    if(canvas){
      var existing=Chart.getChart(canvas);
      if(existing){try{existing.destroy();}catch(e){}}
    }
  });
  chartsInited=false;
}

function initCharts(){
  destroyAllCharts();
  chartsInited=true;
  var D30=[];for(var i=1;i<=30;i++)D30.push('H'+i);

  if(el('cTren')){
    trenChart=new Chart(el('cTren'),{type:'line',
      data:{labels:['Jan','Feb','Mar','Apr','Mei','Jun'],
        datasets:[{label:'IKP',data:[68,70,71,72,73,74.5],borderColor:'#22c55e',
          backgroundColor:'rgba(34,197,94,.08)',fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#22c55e'}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:11}},grid:{color:'rgba(255,255,255,.05)'}},
                y:{min:60,max:85,ticks:{color:'#94a3b8',font:{size:11}},grid:{color:'rgba(255,255,255,.05)'}}},
        animation:{duration:800}}});
  }

  if(el('cHD')){
    var stokD=getStok(),hargaD=getHarga();
    hdChart=new Chart(el('cHD'),{type:'bar',
      data:{labels:stokD.map(function(r){return r.kom.length>7?r.kom.substring(0,7)+'..':r.kom;}),
        datasets:[
          {label:'Harga (rb)',data:stokD.map(function(r){var h=hargaD.find(function(h){return h.kom===r.kom;});return h?+(h.harga/1000).toFixed(1):0;}),backgroundColor:'rgba(59,130,246,.7)',borderRadius:4},
          {label:'HET (rb)',data:stokD.map(function(r){var h=hargaD.find(function(h){return h.kom===r.kom;});return h?+(h.het/1000).toFixed(1):0;}),backgroundColor:'rgba(245,158,11,.4)',borderRadius:4}
        ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#94a3b8',font:{size:10}}}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:10}},grid:{display:false}},
                y:{ticks:{color:'#94a3b8',font:{size:10}},grid:{color:'rgba(255,255,255,.04)'}}},
        animation:{duration:600}}});
  }

  if(el('cSF')){
    var stokList=getStok();
    var stokPreds=stokList.map(function(r){return {kom:r.kom,p:predictKom(r.kom)};}).filter(function(x){return x.p;});
    var stokTop=stokPreds.filter(function(x){return x.p.status!=='AMAN';}).slice(0,3);
    if(!stokTop.length)stokTop=stokPreds.slice(0,3);
    var colors=['#ef4444','#f59e0b','#3b82f6','#22c55e'];
    sfChart=new Chart(el('cSF'),{type:'line',
      data:{labels:D30,datasets:stokTop.map(function(x,idx){
        var base=x.p.hist.stokHist[x.p.hist.stokHist.length-1];
        var dailyTon=base*x.p.hist.stokTrendPct;
        return {label:x.kom,data:D30.map(function(_,i){return Math.max(0,+(base+dailyTon*i).toFixed(1));}),borderColor:colors[idx%colors.length],tension:0.3,pointRadius:0,borderDash:x.p.status==='KRITIS'?[4,4]:[]};
      })},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#94a3b8',font:{size:10}}}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:10},maxTicksLimit:10},grid:{color:'rgba(255,255,255,.04)'}},
                y:{ticks:{color:'#94a3b8',font:{size:10}},grid:{color:'rgba(255,255,255,.04)'}}},
        animation:{duration:600}}});
  }

  if(el('cHF')){
    var hargaList=getHarga();
    var hargaPreds=hargaList.map(function(r){return {kom:r.kom,p:predictKom(r.kom)};}).filter(function(x){return x.p;});
    hargaPreds.sort(function(a,b){return Math.abs(b.p.hist.hargaTrendPct)-Math.abs(a.p.hist.hargaTrendPct);});
    var hargaTop=hargaPreds.slice(0,3);
    hfChart=new Chart(el('cHF'),{type:'line',
      data:{labels:D30,datasets:hargaTop.map(function(x,idx){
        var base=x.p.hist.hargaHist[x.p.hist.hargaHist.length-1];
        var trend=x.p.hist.hargaTrendPct;
        return {label:x.kom,data:D30.map(function(_,i){return Math.round(base*Math.pow(1+trend,i)/1000);}),borderColor:colors[idx%colors.length],tension:0.35,pointRadius:0};
      })},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{labels:{color:'#94a3b8',font:{size:10}}}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:10},maxTicksLimit:8},grid:{color:'rgba(255,255,255,.04)'}},
                y:{ticks:{color:'#94a3b8',font:{size:10},callback:function(v){return 'Rp'+Math.round(v)+'rb';}},grid:{color:'rgba(255,255,255,.04)'}}},
        animation:{duration:600}}});
  }

  if(el('cWeekly')){
    var stokAll=getStok(),hargaAll=getHarga();
    var days7=['H-6','H-5','H-4','H-3','H-2','H-1','Hari Ini'];
    var stokSeries=[0,0,0,0,0,0,0],hargaSeries=[0,0,0,0,0,0,0];
    stokAll.forEach(function(r){
      var hh=genHistory(r.kom);if(!hh)return;
      var last7=hh.stokHist.slice(-7);
      for(var d=0;d<7;d++)stokSeries[d]+=last7[d]||0;
    });
    var hargaCount=hargaAll.length||1;
    hargaAll.forEach(function(r){
      var hh=genHistory(r.kom);if(!hh)return;
      var last7=hh.hargaHist.slice(-7);
      for(var d=0;d<7;d++)hargaSeries[d]+=(last7[d]||0)/hargaCount;
    });
    weeklyChart=new Chart(el('cWeekly'),{type:'line',
      data:{labels:days7,datasets:[
        {label:'Total Stok (ton)',data:stokSeries,borderColor:'#22c55e',backgroundColor:'rgba(34,197,94,.08)',fill:true,tension:.3,pointRadius:3,yAxisID:'y'},
        {label:'Rata-rata Harga (Rp)',data:hargaSeries.map(function(v){return Math.round(v);}),borderColor:'#3b82f6',tension:.3,pointRadius:3,yAxisID:'y1'}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#94a3b8',font:{size:10}}}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:10}},grid:{display:false}},
                y:{position:'left',ticks:{color:'#94a3b8',font:{size:9}},grid:{color:'rgba(255,255,255,.04)'}},
                y1:{position:'right',ticks:{color:'#94a3b8',font:{size:9}},grid:{display:false}}},
        animation:{duration:600}}});
  }

  if(el('cLowStock')){
    var lowStok=getStok().map(function(r){return {kom:r.kom,pct:Math.round(r.stok/r.min*100)};}).sort(function(a,b){return a.pct-b.pct;}).slice(0,6);
    lowStockChart=new Chart(el('cLowStock'),{type:'bar',
      data:{labels:lowStok.map(function(r){return r.kom.length>10?r.kom.substring(0,10)+'..':r.kom;}),
        datasets:[{label:'% Stok / Minimum',data:lowStok.map(function(r){return r.pct;}),
          backgroundColor:lowStok.map(function(r){return r.pct<100?(r.pct<60?'rgba(239,68,68,.75)':'rgba(245,158,11,.75)'):'rgba(34,197,94,.75)';}),borderRadius:4}]},
      options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{ticks:{color:'#94a3b8',font:{size:9},callback:function(v){return v+'%';}},grid:{color:'rgba(255,255,255,.04)'}},
                y:{ticks:{color:'#94a3b8',font:{size:10}},grid:{display:false}}},
        animation:{duration:600}}});
  }

  initHargaChart();
}

function switchTren(period){
  var labels3=['Mar','Apr','Mei','Jun'],vals3=[71,72,73,74.5];
  var labels6=['Jan','Feb','Mar','Apr','Mei','Jun'],vals6=[68,70,71,72,73,74.5];
  var labels12=['Jul','Agt','Sep','Okt','Nov','Des','Jan','Feb','Mar','Apr','Mei','Jun'],vals12=[65,66,67,68,69,70,70,71,71.5,72,73,74.5];
  if(!trenChart)return;
  trenChart.data.labels=period==='3M'?labels3:period==='1Y'?labels12:labels6;
  trenChart.data.datasets[0].data=period==='3M'?vals3:period==='1Y'?vals12:vals6;
  trenChart.update();
}

// ===================== NAVIGATION =====================
var TITLES={dashboard:'Dashboard Eksekutif',stok:'Stok Komoditas',harga:'Harga Pasar & HET',peta:'Peta Geospasial',prediksi:'Prediksi & Analitik',notif:'Notifikasi & Peringatan',chatbot:'SIGAP AI Chat',laporan:'Laporan',aktivitas:'Riwayat Aktivitas',user:'Manajemen User',profil:'Profil Saya'};

// ===================== TEMA (DARK/LIGHT MODE) =====================
function toggleTheme(){
  var isLight=document.body.classList.toggle('light');
  localStorage.setItem('sigap_theme',isLight?'light':'dark');
  if(el('theme-btn'))el('theme-btn').textContent=isLight?'☀️':'🌙';
  toast(isLight?'Mode terang diaktifkan.':'Mode gelap diaktifkan.');
}
function initTheme(){
  var saved=localStorage.getItem('sigap_theme');
  if(saved==='light'){document.body.classList.add('light');if(el('theme-btn'))el('theme-btn').textContent='☀️';}
}

// ===================== LOADING INDICATOR & SKELETON =====================
function showPageLoader(){
  var l=el('page-loader');if(!l)return;
  l.style.transition='none';l.style.width='0';l.classList.add('active');
  requestAnimationFrame(function(){l.style.transition='width .25s ease,opacity .3s ease';l.style.width='65%';});
}
function hidePageLoader(){
  var l=el('page-loader');if(!l)return;
  l.style.width='100%';
  setTimeout(function(){l.classList.remove('active');setTimeout(function(){l.style.width='0';},300);},150);
}
function skeletonRows(tbodyId,cols,rows){
  var tb=el(tbodyId);if(!tb)return;
  var html='';
  for(var r=0;r<rows;r++){
    html+='<tr class="skel-row">';
    for(var c=0;c<cols;c++)html+='<td><div class="skel skel-line" style="width:'+(60+((c*17)%35))+'%"></div></td>';
    html+='</tr>';
  }
  tb.innerHTML=html;
}

var ROLE_BLOCKED={
  admin:[],
  kepala:['user'],
  petugas:['prediksi','chatbot','laporan','aktivitas','user'],
  operator:['stok','peta','prediksi','notif','chatbot','laporan','aktivitas','user']
};

function nav(name,navEl){
  var role=window.currentRole||'admin';
  if((ROLE_BLOCKED[role]||[]).indexOf(name)>=0){
    toast('Anda tidak memiliki akses ke halaman ini.');
    return;
  }
  showPageLoader();
  document.querySelectorAll('.pg').forEach(function(p){p.classList.remove('active');});
  document.querySelectorAll('.ni').forEach(function(n){n.classList.remove('active');});
  var pg=el('pg-'+name);if(pg)pg.classList.add('active');
  if(navEl)navEl.classList.add('active');
  var title=TITLES[name]||name;
  se('ttitle',title);se('tcrumb',title);
  if(name==='peta')renderPeta();
  if(name==='prediksi'){renderPrediksi();setTimeout(initCharts,150);}
  if(name==='dashboard'){setTimeout(initCharts,150);}
  if(name==='harga'){skeletonRows('tb-harga',10,5);setTimeout(function(){renderHarga();initHargaChart();},350);}
  if(name==='stok'){skeletonRows('tb-stok',10,5);setTimeout(renderStok,350);}
  if(name==='laporan'){skeletonRows('tb-laporan',7,4);setTimeout(renderLaporan,350);}
  if(name==='chatbot')setTimeout(initChatbot,80);
  if(name==='aktivitas')renderAktivitas();
  if(name==='notif')renderNotif();
  if(name==='profil'&&el('prof-login'))el('prof-login').textContent=nowStr();
  setTimeout(hidePageLoader,420);
  closeSidebar();
}

// ===================== MODAL =====================
document.addEventListener('click',function(e){if(e.target.classList.contains('mo'))e.target.classList.remove('open');});

// ===================== SIDEBAR =====================
function toggleSidebar(){var sb=el('sidebar'),ov=el('ov');if(sb)sb.classList.toggle('open');if(ov)ov.classList.toggle('show');}
function closeSidebar(){var sb=el('sidebar'),ov=el('ov');if(sb)sb.classList.remove('open');if(ov)ov.classList.remove('show');}

// ===================== CLOCK =====================
function updateClock(){
  var d=new Date();
  var days=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  var months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
  se('tclock',String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')+' WIB | '+days[d.getDay()]+', '+d.getDate()+' '+months[d.getMonth()]+' '+d.getFullYear());
}

// ===================== LOGIN / LOGOUT =====================
var RNAMES={admin:'Admin Dinas',kepala:'Kepala Dinas',petugas:'Petugas Lapangan',operator:'Operator Pasar'};
var RUSERS={admin:'Budi Santoso',kepala:'Dr. Hj. Ratna W.',petugas:'Ahmad Fauzi',operator:'Siti Nurhaliza'};
var RINIT={admin:'AD',kepala:'KD',petugas:'PL',operator:'OP'};
var REMAIL={admin:'budi.s@depok.go.id',kepala:'ratna.w@depok.go.id',petugas:'ahmad.f@depok.go.id',operator:'siti.n@depok.go.id'};

// Kredensial demo per role (username tetap sama dengan email di REMAIL)
var CREDS={
  'admin@depok.go.id':{pass:'admin123',role:'admin'},
  'kepala@depok.go.id':{pass:'kepala123',role:'kepala'},
  'petugas@depok.go.id':{pass:'petugas123',role:'petugas'},
  'operator@depok.go.id':{pass:'operator123',role:'operator'}
};

function fillDemo(e,role){
  document.querySelectorAll('.rbadge').forEach(function(b){b.classList.remove('active');});
  e.classList.add('active');
  var uname=Object.keys(CREDS).filter(function(k){return CREDS[k].role===role;})[0];
  el('lemail').value=uname;
  el('lpass').value=CREDS[uname].pass;
  hideLoginErr();clearFieldErr();
}

function togglePw(){
  var i=el('lpass');var eye=el('pw-eye');
  if(i.type==='password'){i.type='text';eye.textContent='Sembunyikan';}
  else{i.type='password';eye.textContent='Tampilkan';}
}

function showLoginErr(msg){
  var b=el('login-err');
  b.innerHTML='<strong style="margin-right:4px">&#9888;</strong>'+msg;
  b.style.display='block';
  b.style.animation='none';
  void b.offsetWidth;
  b.style.animation='shakeErr .4s ease';
}
function hideLoginErr(){var b=el('login-err');if(b)b.style.display='none';}

function clearFieldErr(){
  if(el('lemail'))el('lemail').style.borderColor='';
  if(el('lpass'))el('lpass').style.borderColor='';
}
function doLogin(){
  var uname=(el('lemail').value||'').trim().toLowerCase();
  var pass=el('lpass').value||'';
  var cred=CREDS[uname];
  clearFieldErr();

  if(!uname&&!pass){
    el('lemail').style.borderColor='var(--red)';el('lpass').style.borderColor='var(--red)';
    showLoginErr('Silakan masukkan email/username dan password terlebih dahulu.');
    el('lemail').focus();return;
  }
  if(!uname){el('lemail').style.borderColor='var(--red)';showLoginErr('Email/username belum diisi.');el('lemail').focus();return;}
  if(!pass){el('lpass').style.borderColor='var(--red)';showLoginErr('Password belum diisi.');el('lpass').focus();return;}
  if(!cred){el('lemail').style.borderColor='var(--red)';showLoginErr('Username tidak ditemukan. Coba gunakan salah satu akun demo di bawah.');return;}
  if(cred.pass!==pass){el('lpass').style.borderColor='var(--red)';showLoginErr('Password salah. Silakan coba lagi.');return;}

  hideLoginErr();
  var btn=el('btn-login');btn.disabled=true;btn.textContent='Memeriksa...';
  setTimeout(function(){btn.disabled=false;btn.textContent='Masuk ke SIGAP';finishLogin(cred.role);},450);
}

function finishLogin(r){
  var photo=localStorage.getItem('sigap_photo_'+r);
  se('sav',RINIT[r]||'AD');se('suname',RUSERS[r]||'User');se('srole',RNAMES[r]||'User');
  se('prof-av',RINIT[r]||'AD');se('prof-nama',RUSERS[r]||'User');se('prof-role2',RNAMES[r]||'User');se('prof-email',REMAIL[r]||'');
  applyAvatarPhoto(r);
  if(el('fh-pet'))el('fh-pet').value=RUSERS[r]||'';
  if(el('fh-t'))el('fh-t').value=new Date().toISOString().split('T')[0];

  // ── HAK AKSES PER ROLE ──────────────────────────────
  // Semua nav items dulu reset
  var navItems=['nav-stok','nav-harga','nav-peta','nav-prediksi','nav-notif','nav-chatbot','nav-laporan','nav-aktivitas','nav-user','nav-profil'];
  navItems.forEach(function(id){var e=el(id);if(e)e.style.display='';});

  if(r==='admin'){
    // Admin: akses penuh semua fitur
    // Tidak ada yang disembunyikan
  }
  else if(r==='kepala'){
    // Kepala Dinas: lihat semua tapi tidak bisa edit stok/harga/user
    // Sembunyikan: Manajemen User
    if(el('nav-user'))el('nav-user').style.display='none';
    // Stok: bisa lihat tapi tombol tambah/hapus/edit disembunyikan via flag
    // Harga: bisa lihat tapi tidak bisa input/edit/hapus
  }
  else if(r==='petugas'){
    // Petugas Lapangan: stok, harga, peta, notifikasi, profil
    // Tidak bisa: prediksi AI, AI Chat, laporan, aktivitas, manajemen user
    if(el('nav-prediksi'))el('nav-prediksi').style.display='none';
    if(el('nav-chatbot'))el('nav-chatbot').style.display='none';
    if(el('nav-laporan'))el('nav-laporan').style.display='none';
    if(el('nav-aktivitas'))el('nav-aktivitas').style.display='none';
    if(el('nav-user'))el('nav-user').style.display='none';
  }
  else if(r==='operator'){
    // Operator Pasar: hanya dashboard, harga (input saja), profil
    // Tidak bisa: stok, peta, prediksi, notifikasi, AI chat, laporan, aktivitas, user
    if(el('nav-stok'))el('nav-stok').style.display='none';
    if(el('nav-peta'))el('nav-peta').style.display='none';
    if(el('nav-prediksi'))el('nav-prediksi').style.display='none';
    if(el('nav-notif'))el('nav-notif').style.display='none';
    if(el('nav-chatbot'))el('nav-chatbot').style.display='none';
    if(el('nav-laporan'))el('nav-laporan').style.display='none';
    if(el('nav-aktivitas'))el('nav-aktivitas').style.display='none';
    if(el('nav-user'))el('nav-user').style.display='none';
  }

  // Set role flag untuk digunakan di render functions
  window.currentRole = r;

  el('pg-login').classList.remove('show');
  el('app').classList.add('show');
  renderAll();
  setTimeout(function(){applyRoleUI();},50);
  setTimeout(initCharts,300);
  updateClock();setInterval(updateClock,1000);
  addAkt('login','Login sebagai '+RNAMES[r]);
}

// ===================== FOTO PROFIL =====================
function applyAvatarPhoto(r){
  var photo=localStorage.getItem('sigap_photo_'+r);
  ['sav','prof-av'].forEach(function(id){
    var elx=el(id);if(!elx)return;
    if(photo){elx.style.backgroundImage='url('+photo+')';elx.style.backgroundSize='cover';elx.style.backgroundPosition='center';elx.textContent='';}
    else{elx.style.backgroundImage='';elx.textContent=RINIT[r]||'AD';}
  });
}

function uploadFotoProfil(input){
  var file=input.files&&input.files[0];
  if(!file)return;
  if(!file.type.startsWith('image/')){toast('File harus berupa gambar.');return;}
  if(file.size>2*1024*1024){toast('Ukuran foto maksimal 2MB.');return;}
  var reader=new FileReader();
  reader.onload=function(ev){
    var r=window.currentRole||'admin';
    localStorage.setItem('sigap_photo_'+r,ev.target.result);
    applyAvatarPhoto(r);
    toast('Foto profil berhasil diperbarui.');
  };
  reader.readAsDataURL(file);
}

function hapusFotoProfil(){
  var r=window.currentRole||'admin';
  localStorage.removeItem('sigap_photo_'+r);
  applyAvatarPhoto(r);
  toast('Foto profil dihapus.');
}

// ===================== KONFIRMASI HAPUS (generik untuk semua CRUD) =====================
var pendingDeleteAction=null;
function confirmDelete(message,onConfirm){
  pendingDeleteAction=onConfirm;
  si('cd-body',message);
  openModal('m-confirm-del');
}
function executeConfirmedDelete(){
  if(typeof pendingDeleteAction==='function')pendingDeleteAction();
  pendingDeleteAction=null;
  closeModal('m-confirm-del');
}
function cancelConfirmedDelete(){
  pendingDeleteAction=null;
  closeModal('m-confirm-del');
}

function doLogout(){
  openModal('m-logout');
}
function confirmLogout(){
  closeModal('m-logout');
  destroyAllCharts();
  el('app').classList.remove('show');
  el('pg-login').classList.add('show');
  document.querySelectorAll('.ni').forEach(function(n){n.classList.remove('active');});
  var first=document.querySelector('.ni');if(first)first.classList.add('active');
  document.querySelectorAll('.pg').forEach(function(p){p.classList.remove('active');});
  var dash=el('pg-dashboard');if(dash)dash.classList.add('active');
  document.querySelectorAll('.rbadge').forEach(function(b){b.classList.remove('active');});
  var firstBadge=document.querySelector('.rbadge');if(firstBadge)firstBadge.classList.add('active');
}

function renderAll(){renderDash();renderStok();renderHarga();renderUser();renderLaporan();renderNotif();renderAktivitas();renderPrediksi();}

// ===================== LOADING =====================
window.addEventListener('load',function(){
  initTheme();
  var ls=el('ls');if(!ls)return;
  var steps=['Memeriksa koneksi...','Memuat data pangan...','Menginisialisasi peta...','Sistem siap!'];
  var i=0;
  var t=setInterval(function(){
    var lst=el('lst');if(lst)lst.textContent=steps[i]||'';
    i++;if(i>=steps.length){clearInterval(t);setTimeout(function(){ls.classList.add('hide');var pl=el('pg-login');if(pl)pl.classList.add('show');},400);}
  },450);
});
// ── ROLE-BASED UI UPDATES ──────────────────────────────────
function applyRoleUI(){
  var r=window.currentRole||'admin';
  // Stok page buttons
  var btnTambahStok=document.querySelector('#pg-stok .btn.bsuc');
  var btnResetStok=document.querySelector('#pg-stok .btn.bout[onclick*="reset"]');
  if(btnTambahStok)btnTambahStok.style.display=(r==='kepala')?'none':'';
  if(btnResetStok)btnResetStok.style.display=(r==='kepala')?'none':'';
  // Harga page: sembunyikan tombol Input Harga Harian untuk kepala (read-only)
  var btnInputHarga=document.querySelector('#pg-harga .btn.bpri');
  if(btnInputHarga)btnInputHarga.style.display=(r==='kepala')?'none':'';
  // Notif: tandai semua - hanya petugas yang lihat saja (kepala tetap bisa kelola)
  var btnTandai=document.querySelector('[onclick="tandaiSemua()"]');
  if(btnTandai)btnTandai.style.display=(r==='petugas')?'none':'';
  // Laporan: kepala hanya lihat+export, tidak bisa buat laporan baru
  if(el('btn-buat-laporan'))el('btn-buat-laporan').style.display=(r==='kepala')?'none':'';
  // Render ulang halaman terkait agar tombol per baris ikut menyesuaikan role
  if(el('tb-stok'))renderStok();
  if(el('tb-harga'))renderHarga();
  if(el('tb-laporan'))renderLaporan();
}
