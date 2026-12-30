/* MIKO, asisten dan kucing virtual SAHABA. © 2026 Salman Alfarisi, S.Pd.
   Konsep (state machine, gerak mandiri, latar transparan) terinspirasi KuroCat (MIT), tanpa menyalin kode atau asetnya.
   Memakai fungsi global dari index.html: $, $$, st, sb, q, all, go, NAV, esc, rn, toast. */
/* MIKO, kucing virtual: karakter, kebutuhan, perilaku, mangkuk, kotoran, bola, panel, dan tanya jawab app. */
// --- cari menu ---
const CARI_STOP=['saya','mau','ingin','cari','buka','di','mana','ke','menu','tolong','bagaimana','cara','apa','fungsi','ini','itu','untuk','tombol','halaman','gimana','langkah','bisa','aku','kamu','data','kegunaan','gunanya','fitur','miko'];
const normal=teks=>teks.toLowerCase().split(/[^a-z0-9]+/).filter(k=>k.length>1&&!CARI_STOP.includes(k));
const daftarMenu=()=>[['dashboard','Home',''],...NAV.flatMap(([g,,a])=>a.map(([k,l])=>[k,l,g]))];
const MENU_SINONIM={dashboard:'beranda home utama',presensi:'absen absensi hadir kehadiran',siswa:'data siswa murid',kelas:'rombel daftar kelas',jurnal:'journal jurnal harian mengajar',catatan:'catat perilaku poin',jadwal:'jadwal pelajaran jam mengajar',kalender:'kalender tanggal libur agenda',nilai:'penilaian input nilai isi nilai',jenis:'jenis penilaian bobot komponen',capaian:'deskripsi capaian rapor',atp:'alur tujuan pembelajaran tp',prota:'program tahunan',promes:'program semester',kktp:'kriteria ketercapaian tujuan',rpm:'rencana pembelajaran mendalam modul ajar',rangkuman:'rangkuman materi',lkpd:'lembar kerja peserta didik',asesmen:'soal ulangan ujian asesmen',remedial:'remedial pengayaan',cetak:'laporan pdf cetak rapor buku absen',hafalan:'hafalan surat pendek',adzan:'adzan iqomah jadwal',kebersihan:'piket kebersihan musolla',sekolah:'pengaturan sekolah profil guru nip kkm semester sandi',cadangan:'backup cadangan pulihkan data',alat:'rolet kelompok acak'};
function cariMenu(teks){
 const kata=normal(teks);
 // cocok per awal kata, supaya "an" atau "ran" tidak nyangkut di tengah kata lain
 return daftarMenu().map(([k,l,g])=>{const isi=(l+' '+(MENU_SINONIM[k]||'')).toLowerCase().split(/[^a-z0-9]+/);
  return[k,l,g,kata.filter(w=>isi.some(x=>x===w||(w.length>2&&x.startsWith(w)))).length]})
  .filter(x=>x[3]>0).sort((a,b)=>b[3]-a[3]);
}
// jawaban langkah demi langkah dari alur yang benar-benar ada di aplikasi
const FAQ=[
 {k:['impor','import','excel'],menu:'siswa',t:'Buka Siswa, lalu ketuk Import Excel. Ketuk Unduh Template dulu. Kolom: Nama, NISN, JK (L/P), dan Kelas yang sama persis dengan nama kelas.'},
 {k:['tambah','siswa','manual'],menu:'siswa',t:'Buka Siswa, lalu ketuk + Tambah Siswa. Isi nama, pilih kelas, lalu Simpan.'},
 {k:['input','isi','nilai','penilaian'],menu:'nilai',t:'Buka Penilaian > Input Nilai. Pilih kelas dan komponen, ketuk Tampilkan Form Nilai, isi angka 0 sampai 100, lalu Simpan Nilai.'},
 {k:['semester','ganti','tahun','pelajaran','periode'],menu:'dashboard',t:'Di Home, ubah Tahun pelajaran dan Semester di bagian atas. Data ikut periode yang dipilih.'},
 {k:['atp','alur','tujuan','tp'],menu:'atp',t:'Buka Administrasi > ATP. Ketuk + Tambah TP untuk satu tujuan, atau Impor ATP untuk file Word atau Excel.'},
 {k:['presensi','absen','absensi','hadir'],menu:'presensi',t:'Buka Kelas > Presensi, lalu pilih kelas dan tanggal. Semua otomatis Hadir. Ubah yang Izin, Sakit, atau Alpa, lalu ketuk Simpan Presensi.'},
 {k:['jurnal','mengajar'],menu:'jurnal',t:'Buka Kelas > Jurnal Harian, lalu ketuk + Tambah Jurnal. Isi materi, lalu Simpan Jurnal.'},
 {k:['laporan','cetak','pdf','rapor','buku'],menu:'cetak',t:'Buka Administrasi > Laporan & PDF. Pilih dokumen dan semester, lalu ketuk Cetak / simpan PDF.'},
 {k:['cadangan','backup','pulihkan'],menu:'cadangan',t:'Buka Lainnya > Cadangan & Pulihkan. Ketuk Unduh Cadangan untuk menyimpan semua data ke satu file.'},
 {k:['jadwal','pelajaran'],menu:'jadwal',t:'Buka Kelas > Jadwal Pelajaran, lalu ketuk + Tambah Jadwal di hari yang dituju.'},
 {k:['kkm','kriteria'],menu:'sekolah',t:'KKM diatur di Lainnya > Pengaturan Sekolah. Bisa juga diubah di grafik Home.'},
 {k:['kata','sandi','password'],menu:'sekolah',t:'Buka Lainnya > Pengaturan Sekolah, lalu isi Ganti kata sandi di bagian bawah.'},
 {k:['kelas','tambah'],menu:'kelas',t:'Buka Kelas > Daftar Kelas, lalu ketuk + Tambah Kelas dan isi nama, misalnya 1A.'},
 {k:['hafalan','hafal','surat'],menu:'hafalan',t:'Buka Musolla > Hafalan Surat Pendek. Pilih kelas dan surat, lalu ketuk A, B, atau C pada tiap siswa.'}
];
// menu yang cocok ikut menentukan: satu kata umum ("tambah") tidak boleh melompat ke topik lain
function cariFaq(tk){
 const cocok=cariMenu(tk.join(' ')).map(x=>x[0]);let best=null,skor=0;
 for(const f of FAQ){const n=f.k.filter(w=>tk.includes(w)).length,pas=cocok.includes(f.menu);
  if(!n||(n<2&&cocok.length&&!pas))continue;
  const v=n+(pas?.5:0);if(v>skor){skor=v;best=f}}
 return [best,skor];
}
const FUNGSI={
 dashboard:'Ringkasan harian: jadwal hari ini, grafik nilai, siswa yang perlu perhatian, serta pilihan tahun pelajaran dan semester.',
 presensi:'Mencatat kehadiran per kelas dan tanggal, plus rekap bulanan.',
 siswa:'Menambah, mengubah, mencari, dan mengimpor data siswa dari Excel.',
 kelas:'Membuat dan mengubah kelas, melihat siswanya, dan menaikkan kelas.',
 jurnal:'Mencatat materi mengajar harian dan mencetak laporannya.',
 catatan:'Mencatat perilaku dan poin siswa.',
 jadwal:'Menyusun jadwal pelajaran per hari.',
 alat:'Rolet acak siswa dan pembagian kelompok.',
 nilai:'Mengisi nilai per komponen, impor dari Excel, dan melihat leger.',
 jenis:'Mengatur komponen penilaian dan bobotnya.',
 capaian:'Membuat deskripsi capaian rapor otomatis dari nilai, bisa disunting.',
 atp:'Menyusun Alur Tujuan Pembelajaran, bisa diimpor atau ditambah satu per satu.',
 prota:'Program Tahunan yang disusun dari ATP.',
 promes:'Program Semester: pembagian JP ke minggu efektif.',
 kktp:'Kriteria Ketercapaian Tujuan Pembelajaran dan interval nilainya.',
 rpm:'Menyimpan dan mencetak Rencana Pembelajaran Mendalam per bab.',
 rangkuman:'Menyimpan dan mencetak rangkuman materi per bab.',
 lkpd:'Menyimpan dan mencetak Lembar Kerja Peserta Didik per bab.',
 asesmen:'Menyimpan dan mencetak soal ulangan beserta kunci jawaban.',
 remedial:'Program remedial dan pengayaan per bab.',
 cetak:'Mencetak buku absensi, rekap presensi, leger nilai, dan jurnal ke PDF.',
 hafalan:'Menilai hafalan surat pendek (A, B, C) dan mencetak rekapnya.',
 adzan:'Jadwal giliran adzan dan iqomah siswa.',
 kebersihan:'Jadwal piket kebersihan musolla.',
 kalender:'Kalender pendidikan: agenda dan hari libur.',
 sekolah:'Data guru, sekolah, kepala sekolah, KKM, semester aktif, dan ganti kata sandi.',
 cadangan:'Mengunduh cadangan semua data dan memulihkannya.'
};
// fungsi tombol: [label persis di layar, menu, penjelasan]
const TOMBOL=[
 ['Simpan Presensi','presensi','menyimpan status hadir semua siswa pada tanggal yang dipilih'],
 ['Tampilkan Form Nilai','nilai','membuka isian nilai untuk kelas dan komponen yang dipilih'],
 ['Simpan Nilai','nilai','menyimpan angka yang diisi'],
 ['Unduh Template Nilai','nilai','mengunduh Excel kosong untuk diisi lalu diimpor'],
 ['Import Nilai','nilai','memasukkan nilai dari Excel'],
 ['Import Excel','siswa','memasukkan banyak siswa sekaligus dari Excel'],
 ['Tambah Siswa','siswa','menambah satu siswa'],
 ['Tambah Kelas','kelas','membuat kelas baru'],
 ['Naik Kelas','kelas','menyalin siswa terpilih ke kelas tahun pelajaran berikutnya'],
 ['Tambah Jadwal','jadwal','menambah jam pelajaran'],
 ['Sinkron Libur','kalender','menambahkan hari libur nasional yang belum ada'],
 ['Impor Kalender','kalender','memasukkan agenda dari file Excel atau CSV'],
 ['Tambah Agenda','kalender','mencatat agenda atau libur'],
 ['Tambah Penilaian','jenis','menambah komponen nilai dan bobotnya'],
 ['Impor ATP','atp','memasukkan ATP dari Word atau Excel'],
 ['Tambah TP','atp','menambah satu tujuan pembelajaran'],
 ['Impor Word','rpm','memasukkan dokumen dari file Word (.docx)'],
 ['Cetak Ulangan','asesmen','mencetak lembar soal saja, tanpa kunci'],
 ['Cetak Administrasi','asesmen','mencetak dokumen lengkap untuk administrasi guru'],
 ['Hapus Semua','atp','menghapus data menu itu; cadangan diunduh dulu'],
 ['Buat ulang dari nilai','capaian','mengganti deskripsi capaian dengan kalimat baru dari nilai'],
 ['Unduh Excel rapor','capaian','mengunduh nilai akhir dan deskripsi ke Excel'],
 ['Tambah Jurnal','jurnal','mencatat jurnal mengajar'],
 ['Unduh Cadangan','cadangan','menyimpan semua data ke satu file'],
 ['Atur ulang','alat','memasukkan kembali semua nama ke rolet']
];
const cariTombol=teks=>{const t=teks.toLowerCase().replace(/impor\b/g,'import');
 return TOMBOL.filter(([l])=>t.includes(l.toLowerCase().replace(/impor\b/g,'import'))).sort((a,b)=>b[0].length-a[0].length)[0]};
// obrolan ringan: hanya bila seluruh kalimat memang cuma sapaan
const OBROLAN=[
 [/^(halo|hallo|hai|hei|hi|assalamu\S*|selamat (pagi|siang|sore|malam)|pagi|siang|sore)( miko)?$/,['Meong! Hai juga! Mau cari menu atau siswa?','Halo! Aku siap bantu. Coba tanya "cara input nilai".']],
 [/^(terima ?kasih|makasih|thanks)( miko| ya)?$/,['Sama-sama! Purr...','Senang bisa bantu, meong!']],
 [/^(siapa (kamu|namamu)|kamu siapa)$/,['Aku MIKO, kucing SAHABA. Aku bisa carikan menu dan data siswa.']],
 [/^(apa kabar|lagi apa)( miko)?$/,['Baik! Lagi mengawasi mangkukku.','Sehat, meong. Kamu sendiri semangat ya!']],
 [/^(lucu|pintar|anak pintar|good)( banget| sekali| miko)?$/,['Purr... jadi malu.','Hehe, elus lagi dong!']]
];
const obrolan=teks=>{const t=teks.toLowerCase().replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim(),o=OBROLAN.find(([r])=>r.test(t));return o?o[1]:null};
// --- kucing ---
const MAKAN={'Dry food':{kenyang:20},'Wet food':{kenyang:30,senang:5},'Fish treat':{kenyang:15,senang:10},'Special treat':{kenyang:25,senang:15,sayang:5}};
const MINTA=['Meong... perutku mulai keroncongan nih. Ada makanan?','Meong... mangkuknya kosong nih.'];
const LABEL=[['kenyang','Kenyang'],['senang','Senang'],['energi','Energi'],['bersih','Bersih'],['sayang','Sayang']];
const SAMPAH='<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M3 15h18c2 0 3-3 1-5-2-1-1-4-4-4-1-3-5-4-7-2-3-1-6 1-6 4-3 0-4 3-2 7z" fill="#a16207"/></svg>';
const BOLA='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#f97316"/><path d="M3 20h34M20 3c-6 8-6 26 0 34M20 3c6 8 6 26 0 34" stroke="#fff" stroke-width="2.2" fill="none"/><circle cx="13" cy="12" r="4" fill="#fff" opacity=".35"/></svg>';
const MANGKUK_MAKAN=k=>`<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M2 8h40c0 10-8 17-20 17S2 18 2 8z" fill="#059669"/><ellipse cx="22" cy="8" rx="20" ry="4" fill="#6ee7b7"/>${k?'<circle cx="14" cy="7" r="2" fill="#a16207"/><circle cx="22" cy="6" r="2" fill="#a16207"/><circle cx="30" cy="7" r="2" fill="#a16207"/>':''}</svg>`;
const KASUR='<svg viewBox="0 0 96 36" aria-hidden="true"><ellipse cx="48" cy="22" rx="46" ry="13" fill="#047857"/><ellipse cx="48" cy="19" rx="36" ry="9" fill="#a7f3d0"/></svg>';
const MANGKUK_MINUM='<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M2 8h40c0 10-8 17-20 17S2 18 2 8z" fill="#0284c7"/><ellipse cx="22" cy="8" rx="20" ry="4" fill="#7dd3fc"/></svg>';
function pasangHewan(){
 if($('#miko'))return;
 const cssEl=document.createElement('style');cssEl.id='miko-css';cssEl.textContent=`
#hewan{position:fixed;left:0;top:0;z-index:6;width:0;height:0}
#miko{position:absolute;left:0;top:0;width:84px;height:84px;cursor:pointer;will-change:transform;touch-action:manipulation}
#miko .lompat{width:100%;height:100%}
#miko .sprite{width:100%;height:100%;transition:transform .25s ease}
#miko[data-h=kiri] .sprite{transform:scaleX(-1)}
#miko svg{width:100%;height:100%;overflow:visible;display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.18))}
#miko .badan,#miko .ekor,#miko .telinga,#miko .mata-buka,#miko .kaki,#miko .kepala{transform-box:fill-box}
#miko .badan{transform-origin:50% 100%}
#miko .ekor{transform-origin:100% 90%;animation:ekor 2.6s ease-in-out infinite alternate}
#miko .telinga{transform-origin:50% 100%;animation:telinga 5.5s ease-in-out infinite}
#miko .mata-buka{transform-origin:50% 50%;animation:kedip 4.8s infinite}
#miko .pupil{transform:translate(var(--mx,0px),var(--my,0px));transition:transform .2s}
#miko.tembus{opacity:.45;pointer-events:none}
#miko .kaki{transform-origin:50% 0}
#miko .gemuk,#miko-panel .gemuk{transform-origin:45px 75px;transform:scaleX(var(--gemuk,1))}
#miko .muka,#miko-panel .muka{transform-origin:68px 45px;transform:scale(calc(.7 + var(--gemuk,1) * .3),1)}
#miko .kepala{transform-origin:50% 90%;transition:transform .3s ease}
#miko[data-s=idle] .badan{animation:napas-pelan 3.2s ease-in-out infinite alternate}
#miko[data-s=jalan] .kaki{animation:langkah .45s ease-in-out infinite alternate}
#miko[data-s=jalan] .kaki-b,#miko[data-s=lari] .kaki-b{animation-delay:-.45s}
#miko[data-s=jalan] .kepala{animation:angguk .45s ease-in-out infinite alternate}
#miko[data-s=lari] .kaki{animation:derap .22s ease-in-out infinite alternate}
#miko[data-s=lari] .lompat{animation:derap-badan .22s ease-in-out infinite alternate}
#miko[data-s=lari] .telinga{animation:none;transform:rotate(-18deg)}
#miko[data-s=lari] .ekor{animation-duration:.4s}
#miko:is([data-s=duduk],[data-s=bosan],[data-s=lihat],[data-s=jilat],[data-s=ngobrol]) .pose-duduk{display:inline}
#miko:is([data-s=duduk],[data-s=bosan],[data-s=lihat],[data-s=jilat],[data-s=ngobrol]) .belakang{display:none}
#miko:is([data-s=duduk],[data-s=bosan],[data-s=lihat],[data-s=jilat],[data-s=ngobrol]) .badan{transform:translate(4px,-1px) rotate(-24deg) scale(.92)}
#miko[data-s=bosan] .ekor{animation-duration:1.1s}
#miko[data-s=lihat] .kepala{animation:tolehan 2.4s ease-in-out infinite alternate}
#miko[data-s=ngobrol] .kepala{animation:tolehan 1.6s ease-in-out infinite alternate}
#miko[data-s=ngobrol] .kaki-a:not(.belakang){animation:sapa-kaki 1s ease-in-out 2}
#miko[data-s=jilat] .kepala{animation:jilatKepala 1.2s ease-in-out infinite}
#miko[data-s=jilat] .kaki-a:not(.belakang){animation:angkatKaki 1.2s ease-in-out infinite}
#miko[data-s=jilat] .lidah{display:inline}
#miko:is([data-s=makan],[data-s=minum]) .kepala{transform:translate(4px,24px) rotate(10deg)}
#miko[data-s=makan] .lompat{animation:kunyah .32s ease-in-out infinite}
#miko[data-s=makan] .mata-buka,#miko[data-s=senang] .mata-buka{display:none}
#miko[data-s=makan] .mata-senang,#miko[data-s=senang] .mata-senang{display:inline}
#miko[data-s=minum] .lidah{display:inline;animation:jilat-air .3s steps(2,jump-none) infinite}
#miko[data-s=main] .lompat{animation:terkam .8s cubic-bezier(.3,.7,.4,1) infinite}
#miko[data-s=main] .kaki-a:not(.belakang){animation:sapa-kaki .4s ease-in-out infinite}
#miko[data-s=buang] .badan{transform:scale(1.02,.7)}
#miko[data-s=buang] .pose-duduk{display:inline}
#miko[data-s=buang] .belakang{display:none}
#miko[data-s=buang] .kepala{transform:translateY(6px)}
#miko[data-s=buang] .ekor{animation:ekorTegak .6s ease-in-out infinite alternate}
#miko[data-s=tidur] .mata-buka,#miko[data-s=tidur] .kaki,#miko[data-s=tidur] .ekor,#miko[data-s=tidur] .mulut{display:none}
#miko[data-s=tidur] :is(.mata-tutup,.pose-tidur){display:inline}
#miko[data-s=tidur] .badan{transform:translateY(7px) scale(1.1,.95);animation:napas 3s ease-in-out infinite alternate}
#miko[data-s=tidur] .kepala{transform:translate(2px,27px) rotate(12deg)}
#miko[data-s=kaget] .lompat{animation:kaget .5s cubic-bezier(.2,.8,.3,1)}
#miko[data-s=senang] .lompat{animation:lompat .6s cubic-bezier(.3,.7,.4,1) 2}
#miko[data-s=sedih] .kepala{transform:translateY(7px) rotate(12deg)}
#miko[data-s=sedih] .telinga{animation:none;transform:rotate(-16deg)}
#miko[data-s=sedih] .airmata{display:inline}
#miko[data-s=sedih] .ekor{animation:none;transform:rotate(-24deg)}
#miko[data-s=elus] .mata-buka{display:none}
#miko[data-s=elus] .mata-senang{display:inline}
#miko[data-s=elus] .kepala{animation:gosok .9s ease-in-out infinite alternate}
#miko[data-s=elus] .ekor{animation-duration:.8s}
#miko[data-s=elus] .hati{display:block}
@keyframes gosok{from{transform:translate(-2px,3px) rotate(-9deg)}to{transform:translate(3px,1px) rotate(9deg)}}
#miko .hati{display:none;position:absolute;left:52px;top:-14px;pointer-events:none;color:#f43f5e}
#miko[data-s=senang] .hati{display:block}
#miko .hati span{position:absolute;opacity:0;animation:zzz 1.4s ease-out infinite}
#miko .hati span:nth-child(2){left:-14px;animation-delay:.45s;font-size:12px}
#miko .hati span:nth-child(3){left:10px;animation-delay:.9s;font-size:14px}
#miko .gel{position:absolute;left:50%;bottom:92px;translate:-50% 0;background:var(--solid);color:var(--ink);padding:6px 12px;border-radius:14px;font-size:.8rem;width:max-content;max-width:200px;text-align:center;box-shadow:var(--tepi);opacity:0;transition:opacity .25s;pointer-events:none}
#miko .gel::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;background:var(--solid);transform:translateX(-50%) rotate(45deg)}
.miko-k{position:absolute;left:0;top:0;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;touch-action:manipulation}
.miko-k svg{width:26px;height:18px;display:block}
.miko-mangkuk{opacity:.7;position:absolute;left:0;top:0;width:44px;height:26px;pointer-events:none}
.miko-mangkuk svg{width:100%;height:100%;display:block}
.miko-kasur{opacity:.7;position:absolute;left:0;top:0;width:96px;height:36px;pointer-events:none}
#miko[data-kotor] .noda{display:inline}
#miko.minggir{opacity:.35;pointer-events:none}
.miko-bola{position:absolute;left:0;top:0;width:48px;height:48px;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;opacity:0;visibility:hidden}
.miko-bola.ada{opacity:1;visibility:visible}
.miko-bola svg{width:34px;height:34px;display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}
#miko-panel{position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));width:min(300px,calc(100vw - 24px));max-height:62vh;overflow:auto;background:var(--solid);color:var(--ink);border-radius:18px;box-shadow:var(--tepi);padding:14px;z-index:7;display:none}
#miko-panel.buka{display:block}
@media(min-width:900px){#miko-panel{bottom:24px;right:24px}}
#miko-panel button{background:#059669;color:#fff}
#miko-panel button.sec{background:#d1fae5;color:#065f46}
#miko-panel .bar{height:8px;border-radius:4px;background:var(--line);overflow:hidden}
#miko-panel .bar i{display:block;height:100%;background:#10b981;transition:width .4s}
#miko-panel .pil{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#miko-panel .pil button{font-size:.8rem;min-height:44px}
#miko-panel .ava{width:44px;height:44px;flex:none;border-radius:14px;background:#d1fae5;overflow:hidden}
#miko-panel .ava svg{width:100%;height:100%;display:block}
#miko-siswa .duo{margin-top:12px}
@keyframes ekor{from{transform:rotate(-12deg)}to{transform:rotate(18deg)}}
@keyframes ekorTegak{from{transform:rotate(30deg)}to{transform:rotate(45deg)}}
@keyframes telinga{0%,88%,100%{transform:rotate(0)}92%{transform:rotate(-12deg)}96%{transform:rotate(6deg)}}
@keyframes kedip{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes langkah{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
@keyframes angkatKaki{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px) rotate(-28deg)}}
@keyframes jilatKepala{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}
@keyframes tolehan{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}
@keyframes napas{to{transform:translateY(7px) scale(1.13,.9)}}
@keyframes napas-pelan{to{transform:scale(1.02,1.04)}}
@keyframes angguk{to{transform:translateY(2px)}}
@keyframes derap{from{transform:rotate(-34deg)}to{transform:rotate(34deg)}}
@keyframes derap-badan{to{transform:translateY(-5px) rotate(-3deg)}}
@keyframes sapa-kaki{50%{transform:translate(1px,-2px) rotate(-38deg)}}
@keyframes kunyah{50%{transform:translateY(1.5px)}}
@keyframes jilat-air{50%{transform:translateY(-3px)}}
@keyframes terkam{0%,100%{transform:translateY(0) rotate(0)}20%{transform:translateY(3px) scale(1.06,.9)}55%{transform:translateY(-18px) rotate(-10deg)}}
@keyframes lompat{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px)}70%{transform:translateY(-4px)}}
@keyframes kaget{0%{transform:scale(1)}35%{transform:translateY(-14px) scale(1.1,.94)}100%{transform:scale(1)}}
#miko[data-h=kiri] .zzz{left:0}
#miko .zzz{display:none;position:absolute;left:58px;top:24px;width:30px;height:30px;pointer-events:none;font-weight:800;color:#6366f1}
#miko[data-s=tidur] .zzz{display:block}
#miko .zzz span{position:absolute;left:0;top:0;opacity:0;animation:zzz 2.8s ease-in infinite;font-size:12px}
#miko .zzz span:nth-child(2){animation-delay:.9s;font-size:15px}
#miko .zzz span:nth-child(3){animation-delay:1.8s;font-size:18px}
@keyframes zzz{0%{opacity:0;transform:translate(0,10px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(14px,-26px) scale(1.1)}}
#miko .ingus{transform-box:fill-box;transform-origin:50% 0}
#miko[data-s=tidur] .ingus{display:inline;animation:ingus 3.2s ease-in-out infinite}
@keyframes ingus{0%{transform:scale(.2);opacity:1}40%{transform:scale(1.8);opacity:1}52%{transform:scale(1.9);opacity:0}60%,100%{transform:scale(.2);opacity:0}}
#miko[data-s=marah] .marah-g{display:inline}
#miko[data-s=marah] .lompat{animation:getar .18s linear infinite}
#miko[data-s=marah] .ekor{animation:ekorTegak .3s ease-in-out infinite alternate}
@keyframes getar{0%,100%{transform:translateX(-2px)}50%{transform:translateX(2px)}}
#miko.kecil{scale:.6}
#miko{touch-action:none}
#miko-buka{position:fixed;right:12px;bottom:calc(68px + env(safe-area-inset-bottom));display:none;min-height:44px;padding:0 14px;font-size:.85rem;z-index:6;box-shadow:var(--tepi)}
@media(min-width:900px){#miko-buka{right:24px;bottom:24px}}
#miko-chip{position:fixed;left:8px;bottom:calc(68px + env(safe-area-inset-bottom));min-height:44px;padding:0 12px;font-size:.8rem;z-index:6}
@media(min-width:900px){#miko-chip{left:auto;right:24px;bottom:24px}}
#hewan.sembunyi>*{display:none!important}
#hewan.sembunyi>#miko-buka{display:block!important}
@media(prefers-reduced-motion:reduce){#miko *,#miko,#miko-panel *{animation:none!important;transition:none!important}}
@media print{#hewan{display:none}}
`;
 document.head.append(cssEl);
 const hewan=$('#hewan');
 const el=document.createElement('div');el.id='miko';el.tabIndex=0;el.dataset.s='idle';el.dataset.h='kanan';
 el.setAttribute('role','button');el.setAttribute('aria-label','MIKO, kucing peliharaan. Ketuk untuk membuka panel.');
 el.innerHTML=`<div class="gel" role="status" aria-live="polite"></div><div class="lompat"><div class="sprite"><svg viewBox="0 0 100 100" aria-hidden="true">
  <defs><radialGradient id="mk-putih" cx=".38" cy=".28" r=".8"><stop offset=".5" style="stop-color:var(--bulu,#fff)"/><stop offset=".85" style="stop-color:color-mix(in srgb,var(--bulu,#fff),#b08068 7%)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--bulu,#fff),#7a5a50 22%)"/></radialGradient><radialGradient id="mk-oren" cx=".35" cy=".28" r=".85"><stop offset="0" style="stop-color:color-mix(in srgb,var(--corak,#f59325),#fff 35%)"/><stop offset=".65" style="stop-color:var(--corak,#f59325)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--corak,#f59325),#000 12%)"/></radialGradient><radialGradient id="mk-iris" cx=".5" cy=".75" r=".7"><stop offset="0" style="stop-color:var(--iris,#f2b33d)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--iris,#f2b33d),#000 45%)"/></radialGradient></defs>
  <ellipse class="bayang" cx="50" cy="93" rx="30" ry="4" fill="#000" opacity=".16"/>
  <g class="gemuk">
  <g class="ekor" fill="none" stroke-linecap="round"><path d="M24 70C6 74 3 57 13 44" stroke="#b98a6a" stroke-width="10.6"/><path d="M24 70C6 74 3 57 13 44" style="stroke:var(--corak,#f59325)" stroke-width="8"/><path d="M9 52q4 2 8 0M8 62q5 0 8-4" style="stroke:color-mix(in srgb,var(--corak,#f59325),#000 15%)" stroke-width="2"/><path d="M12 45.500 13 44" style="stroke:var(--bulu,#fff)" stroke-width="7"/></g>
  <g class="kaki kaki-a belakang"><path d="M34 74V86q-1 6.500 6.500 6.500T47 86V74" style="fill:color-mix(in srgb,var(--bulu,#fff),#8a6a5a 14%)" stroke="#b98a6a" stroke-width="1.3"/><path d="M38.5 90v2M42.5 90v2" stroke="#b98a6a" stroke-width=".7" stroke-linecap="round"/></g><g class="kaki kaki-b"><path d="M55 74V86q-1 6.500 6.500 6.500T68 86V74" style="fill:color-mix(in srgb,var(--bulu,#fff),#8a6a5a 14%)" stroke="#b98a6a" stroke-width="1.3"/><path d="M59.5 90v2M63.5 90v2" stroke="#b98a6a" stroke-width=".7" stroke-linecap="round"/></g>
  <g class="badan"><ellipse cx="44" cy="70" rx="25" ry="15" fill="url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3"/><path d="M24 62q8-9 22-7q1 9-9 12q-10 1-13-5z" fill="url(#mk-oren)"/></g>
  <g class="pose-duduk" display="none"><ellipse cx="33" cy="80" rx="13" ry="11" fill="url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3"/><path d="M22 77q4-10 16-7q-2 8-16 7z" fill="url(#mk-oren)"/><ellipse cx="42" cy="90" rx="8" ry="3.600" style="fill:var(--bulu,#fff)" stroke="#b98a6a" stroke-width="1.3"/></g>
  <g class="kaki kaki-b belakang"><path d="M23 74V86q-1 6.500 6.500 6.500T36 86V74" style="fill:url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3"/><path d="M27.5 90v2M31.5 90v2" stroke="#b98a6a" stroke-width=".7" stroke-linecap="round"/></g><g class="kaki kaki-a"><path d="M48 74V86q-1 6.500 6.500 6.500T61 86V74" style="fill:url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3"/><path d="M52.5 90v2M56.5 90v2" stroke="#b98a6a" stroke-width=".7" stroke-linecap="round"/></g>
  <g class="noda" display="none" fill="#a8a29e" opacity=".75"><circle cx="30" cy="68" r="3.5"/><circle cx="49" cy="76" r="2.5"/><circle cx="56" cy="62" r="3"/></g>
  </g><g class="muka">
  <g class="kepala">
   <g class="telinga"><path d="M47 32Q46 12 50 9Q55 9 66 23z" fill="url(#mk-oren)" stroke="#b98a6a" stroke-width="1.3" stroke-linejoin="round"/><path d="M50 27l1-12 10 9z" fill="#ffb3ba"/></g>
   <g class="telinga"><path d="M72 22Q83 9 87 10Q90 13 88 33z" fill="url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3" stroke-linejoin="round"/><path d="M76 23l9-8 1 13z" fill="#ffb3ba"/></g>
   <path d="M68 18C83 18 92 28 91 39Q96 46 90 49Q88 62 68 62Q48 62 45 50Q39 46 44 39C43 28 53 18 68 18Z" fill="url(#mk-putih)" stroke="#b98a6a" stroke-width="1.3" stroke-linejoin="round"/>
   <path d="M67 18.5C53 18 44 27 44.500 37Q55 39 61 31Q67 27 67 18.5Z" fill="url(#mk-oren)"/><path d="M76 20q9 3 12 11q-8 1-12-4z" fill="url(#mk-oren)"/>
   <ellipse cx="50.5" cy="50" rx="4.4" ry="2.6" fill="#ff8fa3" opacity=".5"/><ellipse cx="85" cy="50" rx="4.4" ry="2.6" fill="#ff8fa3" opacity=".5"/>
   <g class="mata-buka"><ellipse cx="59" cy="40" rx="6.4" ry="7.6" fill="#fff" stroke="#5b3a29" stroke-width="1"/><g class="pupil"><ellipse cx="59" cy="40.6" rx="5" ry="6.2" fill="url(#mk-iris)"/><ellipse cx="59" cy="40.8" rx="2.9" ry="4.4" fill="#1c1210"/><circle cx="60.9" cy="37.4" r="2.1" fill="#fff"/><circle cx="57" cy="43.6" r="1" fill="#fff"/></g><path d="M52.4 37q6.6-7 13.2 0" fill="none" stroke="#5b3a29" stroke-width="1.6" stroke-linecap="round"/></g><g class="mata-buka"><ellipse cx="77" cy="40" rx="6.4" ry="7.6" fill="#fff" stroke="#5b3a29" stroke-width="1"/><g class="pupil"><ellipse cx="77" cy="40.6" rx="5" ry="6.2" fill="url(#mk-iris)"/><ellipse cx="77" cy="40.8" rx="2.9" ry="4.4" fill="#1c1210"/><circle cx="78.9" cy="37.4" r="2.1" fill="#fff"/><circle cx="75" cy="43.6" r="1" fill="#fff"/></g><path d="M70.4 37q6.6-7 13.2 0" fill="none" stroke="#5b3a29" stroke-width="1.6" stroke-linecap="round"/></g>
   <path class="mata-tutup" display="none" d="M53 42q6 5 12 0M71 42q6 5 12 0" fill="none" stroke="#3b2418" stroke-width="2.2" stroke-linecap="round"/>
   <path class="mata-senang" display="none" d="M53 43q6-7 12 0M71 43q6-7 12 0" fill="none" stroke="#3b2418" stroke-width="2.4" stroke-linecap="round"/>
   <path d="M65.8 48.5h4.4l-2.2 2.6z" fill="#f2708a"/>
   <path class="mulut" d="M63 53q2.5 2.6 5-.6q2.500 3.200 5 .600" fill="none" stroke="#8a5a44" stroke-width="1.2" stroke-linecap="round"/>
   <path class="lidah" display="none" d="M65.5 54h5v4q-2.5 3-5 0z" fill="#ff7d96"/>
   <path class="airmata" display="none" d="M53 47q-3 5 0 7q3-2 0-7z" fill="#7dd3fc"/>
   <g class="ingus" display="none"><circle cx="71" cy="54" r="3" fill="#bfe9ff" stroke="#7dd3fc" stroke-width=".8"/></g>
   <g class="marah-g" display="none"><path d="M53 30l11 5M83 30l-11 5" fill="none" stroke="#3b2418" stroke-width="2.6" stroke-linecap="round"/><path d="M63 56q5-4 10 0" fill="none" stroke="#3b2418" stroke-width="1.6" stroke-linecap="round"/></g>
   <path d="M53 51l-11-2M53 54l-10 2M83 51l11-2M83 54l10 2" stroke="#b9a497" stroke-width=".8" stroke-linecap="round"/>
  </g>
  </g><g class="gemuk"><g class="pose-tidur" display="none"><path d="M20 74Q6 93 36 91Q50 91 56 88" fill="none" style="stroke:var(--corak,#f59325)" stroke-width="8" stroke-linecap="round"/><ellipse cx="64" cy="90" rx="6" ry="3.5" style="fill:var(--bulu,#fff)" stroke="#b98a6a" stroke-width="1.3"/><ellipse cx="80" cy="90" rx="6" ry="3.5" style="fill:var(--bulu,#fff)" stroke="#b98a6a" stroke-width="1.3"/></g></g></svg></div></div><div class="hati" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span></div><div class="zzz" aria-hidden="true"><span>Z</span><span>Z</span><span>Z</span></div>`;
 const mangkukMakan=document.createElement('div');mangkukMakan.className='miko-mangkuk';
 const mangkukMinum=document.createElement('div');mangkukMinum.className='miko-mangkuk';
 const kasur=document.createElement('div');kasur.className='miko-kasur';kasur.innerHTML=KASUR;
 hewan.append(kasur,mangkukMakan,mangkukMinum,el);
 const gel=$('.gel',el);
 const bola=document.createElement('div');bola.className='miko-bola';bola.tabIndex=0;bola.setAttribute('role','button');bola.setAttribute('aria-label','Bola MIKO. Ketuk untuk menendang.');bola.innerHTML=BOLA;hewan.append(bola);

 const acak=(a,b)=>a+Math.random()*(b-a),pilih=l=>l[Math.floor(Math.random()*l.length)];
 // area jelajah: seluruh area konten, di bawah header dan di atas navigasi
 const bidang=()=>{const kiri=lebar.matches?252:8,kanan=Math.max(kiri,innerWidth-92),atas=lebar.matches?80:70,bawah=Math.max(atas,tinggi());return[kiri,kanan,atas,bawah]};
 const tinggi=()=>innerHeight-84-(lebar.matches?16:72);
 // cari tempat kosong; kalau layar penuh, menepi ke pojok kanan bawah
 const titikAcak=()=>{const[kiri,kanan,atas,bawah]=bidang();for(let i=0;i<15;i++){const x=acak(kiri,kanan),y=acak(atas,bawah);if(!tutupi(x,y))return[x,y]}return[kanan,bawah]};
 // posisi mangkuk: makan di kiri bawah, minum di sebelahnya. Kucing berdiri di depan mangkuk
 const posMangkuk=()=>{const[kiri,,,bawah]=bidang();mangkukMakan.style.transform=`translate(${kiri+46}px,${bawah+64}px)`;mangkukMinum.style.transform=`translate(${kiri+102}px,${bawah+64}px)`;kasur.style.transform=`translate(${kiri+158}px,${bawah+60}px)`};
 const titikMakan=()=>{const[kiri,,,bawah]=bidang();return[kiri+10,bawah]};
 const titikMinum=()=>{const[kiri,,,bawah]=bidang();return[kiri+66,bawah]};
 const titikKasur=()=>{const[kiri,,,bawah]=bidang();return[kiri+164,bawah]};
 // apakah kucing di (x,y) menutupi tombol, isian, atau tabel
 const tutupi=(x,y)=>menutupi(x,y,84,'button,input,select,textarea,a,label,summary,table,td,th');
 const menutupi=(x,y,u,sel)=>[[.5,.36],[.2,.6],[.8,.6],[.5,.85]].some(([dx,dy])=>document.elementsFromPoint(x+dx*u,y+dy*u).some(e=>!hewan.contains(e)&&e.matches(sel)));
 const posisi=()=>{const r=el.getBoundingClientRect();return[r.left,r.top]};
 const tata=(x,y,ms)=>{el.style.transition=ms?`transform ${ms}ms linear`:'none';el.style.transform=`translate(${x}px,${y}px)`};
 const gaya=s=>{el.dataset.s=s};

 // kebutuhan: 0 buruk, 100 baik. Turun pelan per jam, kotoran mempercepat turunnya kebersihan
 const KEY='miko-'+st.uid,ATUR={kenyang:70,senang:70,energi:70,bersih:70,sayang:50,kx:[],kotoranAt:0,t:Date.now()};
 let M=ATUR;
 try{M={...ATUR,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
 M.kx=(M.kx||[]).filter(Array.isArray);
 if(!M.kotoranAt)M.kotoranAt=Date.now()+acak(2,4)*36e5;
 const simpan=()=>{M.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}};
 const batasi=v=>Math.round(Math.max(0,Math.min(100,v)));
 const LAJU={kenyang:-3,senang:-2,energi:-2.5,bersih:-1.5,sayang:-1};
 function susut(){const jam=Math.min(24,(Date.now()-M.t)/36e5);
  for(const k in LAJU)M[k]=batasi(M[k]+LAJU[k]*jam);
  M.bersih=batasi(M.bersih-M.kx.length*jam);M.beban=Math.max(0,(M.beban||0)-jam*3);simpan()}
 function beri(d){for(const k in d)M[k]=batasi(M[k]+d[k]);simpan();panelBar();gambarMangkuk()}
 // beban: tiap pertanyaan dan tugas menambah beban; terlalu banyak = marah. Beban turun seiring waktu (lihat susut)
 function marah(){M.beban=0;simpan();berhenti();sibuk=true;gaya('marah');bubble(pilih(['Grrr! Pertanyaan dan tugas terus, aku capek!','Cukup! Biarkan aku istirahat dulu!']));clearTimeout(t);t=setTimeout(()=>{sibuk=false;gaya('idle');jeda()},6000)}
 function tambahBeban(n){M.beban=(M.beban||0)+n;if(M.beban>=6)return marah();simpan()}

 // panel interaksi dan gelembung kata
 const panel=document.createElement('div');panel.id='miko-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Panel MIKO');
 panel.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
  <div style="display:flex;gap:10px;align-items:center"><div class="ava">${$('#miko svg').outerHTML.replace('0 0 100 100','36 6 64 64')}</div><div><b>MIKO</b><br><small style="color:var(--mut)">Kucing SAHABA</small></div></div>
  <button type="button" class="sec ico" data-tutup aria-label="Tutup panel">×</button></div>
 <input id="miko-cari" type="search" placeholder="Cari menu cepat" aria-label="Cari menu cepat" autocomplete="off" style="margin-top:10px"><div id="miko-hasil" class="pil" aria-live="polite"></div>
 <div id="miko-bar"></div>
 <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px">
  <button type="button" data-aksi="feed">Feed</button><button type="button" data-aksi="minum">Minum</button><button type="button" data-aksi="play">Play</button><button type="button" data-aksi="clean">Clean</button>
  <button type="button" data-aksi="pet">Pet</button><button type="button" data-aksi="groom">Sisir</button><button type="button" data-aksi="sleep">Sleep</button>
  <button type="button" data-aksi="chat">Chat</button><button type="button" data-aksi="menu" aria-expanded="false" aria-controls="miko-menu" >Cari Menu</button>
  <button type="button" class="sec" data-aksi="gaya" style="grid-column:span 3">Ubah tampilan</button>
  <button type="button" class="sec" data-aksi="kecil">Kecilkan</button><button type="button" class="sec" data-aksi="sembunyi" style="grid-column:span 2">Sembunyikan</button>
 </div>
 <div id="miko-menu" hidden>${[['',[['dashboard','Home']]],...NAV.map(([g,,a])=>[g,a])].map(([g,a])=>`<div class="pil">${g?`<small style="width:100%;color:var(--mut)">${g}</small>`:''}${a.map(([k,l])=>`<button type="button" class="sec" data-buka="${k}">${esc(l)}</button>`).join('')}</div>`).join('')}</div>
 <div id="miko-makan" class="pil" hidden>${Object.keys(MAKAN).map(j=>`<button type="button" data-makan="${j}">${j}</button>`).join('')}</div>
 <form id="miko-chat" hidden style="margin-top:10px"><input id="miko-tanya" maxlength="80" placeholder="Tanya MIKO, mis. cari absensi" aria-label="Tanya MIKO"><button style="margin-top:6px;width:100%">Tanya</button></form>
 <div id="miko-jawab" role="status" aria-live="polite" style="margin-top:8px;font-size:.88rem"></div>`;
 hewan.append(panel);
 const panelBar=()=>{$('#miko-bar',panel).innerHTML=LABEL.map(([k,l])=>`<div style="margin-top:6px"><div style="display:flex;justify-content:space-between;font-size:.8rem"><span>${l}</span><b>${M[k]}%</b></div><div class="bar"><i style="width:${M[k]}%"></i></div></div>`).join('')};
 const panelBuka=()=>{panelBar();panel.classList.add('buka')},panelTutup=()=>{panel.classList.remove('buka');if(el.dataset.s==='ngobrol')gaya('idle')};
 const bubble=txt=>{gel.textContent=txt;gel.style.marginLeft='0px';const r=gel.getBoundingClientRect();gel.style.marginLeft=Math.max(8-r.left,0)+Math.min(innerWidth-8-r.right,0)+'px';gel.style.opacity=1;clearTimeout(bubble.t);bubble.t=setTimeout(()=>gel.style.opacity=0,2600)};
 const tekan=(e,f)=>{e.onclick=f;e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();f()}}};
 const gambarKotoran=()=>{$$('.miko-k',hewan).forEach(e=>e.remove());M.kx.forEach(k=>{const d=document.createElement('div');d.className='miko-k';d.innerHTML=SAMPAH;d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Kotoran MIKO. Ketuk untuk membersihkan.');
  // dijepit ke layar supaya tetap bisa diketuk setelah tablet diputar
  d.style.transform=`translate(${Math.max(0,Math.min(innerWidth-44,k[0]-10))}px,${Math.max(0,Math.min(innerHeight-44,k[1]-14))}px)`;
  tekan(d,()=>{M.kx=M.kx.filter(x=>x!==k);gambarKotoran();beri({bersih:12});bubble(pilih(['Makasih sudah dibersihkan!','Wangi lagi, meong!']))});hewan.append(d)})};
 const gambarMangkuk=()=>{el.toggleAttribute('data-kotor',M.bersih<30);mangkukMakan.innerHTML=MANGKUK_MAKAN(M.kenyang<60);mangkukMinum.innerHTML=MANGKUK_MINUM};

 // perilaku: jalan, diam, kegiatan, bola, dan kursor
 let sibuk=false,t,tg,terakhir=Date.now(),kursor=null,kursorAt=0;
 document.addEventListener('pointerdown',()=>{terakhir=Date.now()},{passive:true});
 let rafLirik=0;const lirik=e=>{if(rafLirik)return;rafLirik=requestAnimationFrame(()=>{rafLirik=0;const r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/3,j=Math.hypot(dx,dy)||1;
  el.style.setProperty('--mx',(el.dataset.h==='kiri'?-1:1)*dx/j*1.4+'px');el.style.setProperty('--my',dy/j*1.4+'px')})};
 document.addEventListener('pointerdown',lirik,{passive:true});
 // kursor di atas kepala = dielus. Dihitung dari posisi, jadi tetap jalan saat MIKO tembus klik
 let elusT,elusAt=0;
 const elus=e=>{if(e.pointerType==='touch'||hewan.classList.contains('sembunyi'))return;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,hx=el.dataset.h==='kiri'?1-x:x;
  const kena=hx>.44&&hx<.93&&y>.08&&y<.62;
  if(kena&&['idle','duduk','jalan','lari','lihat','ngobrol','bosan','sedih','senang'].includes(el.dataset.s)){
   berhenti();sibuk=true;gaya('elus');bubble(pilih(['Purr... enak sekali...','Elus lagi dong, purr...']));
   if(Date.now()-elusAt>5000){elusAt=Date.now();beri({sayang:5,senang:3})}}
  if(kena){clearTimeout(elusT);elusT=0}
  else if(el.dataset.s==='elus'&&!elusT)elusT=setTimeout(()=>{elusT=0;if(el.dataset.s==='elus'){sibuk=false;gaya('idle');jeda()}},600)};
 document.addEventListener('pointermove',elus,{passive:true});
 document.addEventListener('pointermove',e=>{kursor=[e.clientX,e.clientY];kursorAt=Date.now();lirik(e)},{passive:true});
 const jeda=()=>{clearTimeout(t);t=setTimeout(aksi,acak(2500,6000))};
 const tahan=(s,ms)=>{sibuk=true;gaya(s);clearTimeout(t);t=setTimeout(()=>{sibuk=false;gaya('idle');jeda()},ms)};
 const berhenti=()=>{const[x,y]=posisi();tata(x,y,0);clearTimeout(t);sibuk=false};
 // jalan ke (tx,ty) di area jelajah, lalu panggil selesai. Tanpa selesai, kembali diam dan jeda acak.
 // kecepatan ikut suasana hati: senang berjalan lebih cepat, sedih lebih lambat
 function ke(tx,ty,selesai){
  const[kiri,kanan,atas,bawah]=bidang(),x=Math.min(kanan,Math.max(kiri,tx)),y=Math.min(bawah,Math.max(atas,ty)),[cx,cy]=posisi(),jarak=Math.hypot(x-cx,y-cy);
  const lanjut=()=>{if(selesai)return selesai();sibuk=false;gaya('idle');jeda()};
  if(jarak<24||diam.matches){lanjut();return false}
  const lari=Math.random()<(M.senang>70?.45:M.energi<40?0:.2),kali=M.senang>70?1.25:M.senang<30?.8:1,ms=jarak/((lari?150:55)*kali)*1000;
  el.dataset.h=x<cx?'kiri':'kanan';gaya(lari?'lari':'jalan');sibuk=true;
  tata(x,y,ms);clearTimeout(t);t=setTimeout(lanjut,ms+80);return true;
 }
 // bola muncul, kucing mengejar, bola menggelinding; bisa diketuk untuk ditendang lagi. Hilang setelah 20 detik didiamkan
 let tb;
 const sembunyiBola=()=>{clearTimeout(tb);bola.classList.remove('ada')};
 const taruhBola=(x,y,ms)=>{bola.style.transition=ms?`transform ${ms}ms cubic-bezier(.2,.8,.3,1)`:'none';bola.style.transform=`translate(${x}px,${y}px)`;bola.classList.add('ada');clearTimeout(tb);tb=setTimeout(sembunyiBola,20000)};
 function kejar(n,bx,by){
  if(n<=0)return tahan('senang',1500);
  ke(bx-30,by-40,()=>{
   const[kiri,kanan,atas,bawah]=bidang();
   const nx=Math.min(kanan,Math.max(kiri,bx+acak(-110,110))),ny=Math.min(bawah,Math.max(atas,by+acak(-70,70)));
   sibuk=true;gaya('main');taruhBola(nx,ny,700);t=setTimeout(()=>kejar(n-1,nx,ny),800);
  });
 }
 function main(){
  berhenti();const[bx,by]=titikAcak();
  taruhBola(bx,by,0);
  bubble(pilih(['Wah! Ayo! Aku siap mengejar bola!','Hup! Bolanya mau ke mana?']));
  kejar(2,bx,by);
 }
 function tendang(){
  const[nx,ny]=titikAcak();taruhBola(nx,ny,700);
  if(el.dataset.s==='marah')return; // sedang marah: bola bergerak, MIKO cuek
  berhenti();sibuk=true;gaya('idle');beri({senang:5,energi:-3});
  bubble(pilih(['Hup! Tangkap!','Lagi, lagi!','Bolaku!']));
  t=setTimeout(()=>kejar(1,nx,ny),300);
 }
 tekan(bola,tendang);
 // mode bosan: kalau lama tidak disentuh, kucing datang ke pojok kanan atas dan minta perhatian
 function bosan(){
  terakhir=Date.now();const[,kanan,atas]=bidang();
  ke(kanan-20,atas+10,()=>{bubble(pilih(['Meong... kamu sibuk ya? Aku di sini saja sambil tidur sebentar.','Bosan nih... main yuk?','Halo? Masih ada orang?']));tahan('bosan',25000)});
 }
 function ikutiKursor(){
  const[kiri,kanan,atas,bawah]=bidang();
  ke(kursor[0]+20,kursor[1]+10,()=>tahan('lihat',acak(2000,4000)));
 }
 // buang kotoran: berhenti, jongkok, tinggalkan kotoran, lalu pergi jilat badan
 function buang(){
  const[x,y]=posisi();M.kx.push([x,y+68]);M.kotoranAt=Date.now()+acak(2,4)*36e5;gambarKotoran();simpan();
  berhenti();sibuk=true;gaya('buang');
  toast('MIKO buang kotoran. Ketuk kotorannya untuk membersihkan.');
  t=setTimeout(()=>{const[a,b]=titikAcak();ke(a,b,()=>tahan('jilat',2400))},1800);
 }
 function sapa(){
  if(el.dataset.s==='tidur'){berhenti();sibuk=true;gaya('kaget');bubble(pilih(['HAH?! Siapa yang bangunin aku?!','Grrr... aku lagi tidur tau!']));beri({sayang:-5});t=setTimeout(()=>{gaya('marah');bubble('Grrr! Jangan ganggu aku tidur!');t=setTimeout(()=>{sibuk=false;gaya('idle');jeda()},5000)},700);return}
  berhenti();sibuk=true;gaya('kaget');bubble(pilih(['Eh! Kaget tau!','Meong? Ada apa?','Wah, kamu datang!']));beri({sayang:1});
  t=setTimeout(()=>{gaya('senang');bubble(pilih(['Purr... purr... nyaman sekali!','Wah! Ayo! Aku siap mengejar bola!','Yeay! Terima kasih sudah menyapa!']));t=setTimeout(()=>{sibuk=false;gaya('idle');jeda()},1600)},600);
 }
 function makan(j){berhenti();const[x,y]=titikMakan();ke(x,y,()=>{gaya('makan');beri(MAKAN[j]);beri({sayang:3});bubble(pilih(['Nyam nyam!','Enak sekali!','Makasih makanannya!'])); clearTimeout(t);sibuk=true;t=setTimeout(()=>{if(M.kenyang<85){sibuk=false;gaya('idle');return jeda()}bubble(pilih(['Kenyang... aku rebahan dulu ya.','Perutku penuh, purr...']));gaya('senang');t=setTimeout(()=>{sibuk=false;tahan('duduk',8000)},1300)},2600)})}
 function minum(){berhenti();const[x,y]=titikMinum();ke(x,y,()=>{beri({energi:5});bubble('Glek glek, segar!');tahan('minum',2600)})}
 function aksi(){
  if(sibuk)return;
  if(document.hidden||hewan.classList.contains('sembunyi'))return jeda();
  const rata=(M.kenyang+M.senang+M.energi+M.bersih+M.sayang)/5,r=Math.random();
  if(panel.classList.contains('buka')){gaya('ngobrol');return jeda()} // diam menemani selama panel terbuka
  if(diam.matches)return tahan(M.energi<30?'tidur':'duduk',acak(5000,10000));
  if(tutupi(...posisi())){const[x,y]=titikAcak();return ke(x,y)}
  if(M.bersih<30&&r<.3){bubble(pilih(['Ih, buluku lengket...','Aku gatal, bersihkan dong.']));return tahan('jilat',3000)}
  if(M.kenyang<30&&r<.6){const[x,y]=titikMakan();return ke(x,y,()=>{bubble(pilih(MINTA));tahan('idle',3000)})}
  if(M.energi<40&&r<.12)return minum();
  if(M.energi<25&&r<.5)return tidur(acak(12000,25000));
  if(M.energi<40&&r<.5)return tahan('duduk',acak(5000,10000));
  if(Date.now()-terakhir>180000&&r<.6)return bosan();
  if(rata<35&&r<.3)return tahan('sedih',acak(6000,9000));
  if(kursor&&Date.now()-kursorAt<8000&&r<M.sayang/300)return ikutiKursor(); // makin sayang, makin sering nempel
  if(M.senang>70&&r<.35)return main();
  if(r<.5){const[x,y]=titikAcak();return ke(x,y)}
  if(r<.6)return tahan('lihat',acak(3000,6000));
  if(r<.68)return tahan('duduk',acak(4000,9000));
  if(r<.76)return tahan('jilat',3000);
  if(r<.84)return tahan('idle',acak(1500,3000));
  if(r<.92)return main();
  return tidur(acak(12000,25000));
 }
 function tidur(ms){const[x,y]=titikKasur();ke(x,y,()=>tahan('tidur',ms))}
 function cekKotoran(){
  if(!sibuk&&M.kx.length<3&&Date.now()>=M.kotoranAt&&M.kenyang>35)buang();
 }
 // tanya jawab: nama siswa, lalu menu (langsung dibuka), lalu langkah cara pakai
 async function jawab(teks){
  tambahBeban(1);
  const out=$('#miko-jawab',panel),tk=normal(teks),howto=/\b(cara|bagaimana|gimana|langkah)\b/i.test(teks),fungsi=/\b(fungsi|kegunaan|gunanya)\b|\bapa itu\b/i.test(teks);
  const p=t=>`<p style="margin:0 0 4px">${esc(t)}</p>`,tombol=k=>`<button type="button" class="sec" data-buka="${k}" style="width:100%;justify-content:flex-start;margin-top:4px">Buka ${esc(labelMenu(k))}</button>`;
  const santai=obrolan(teks);if(santai){out.textContent=pilih(santai);return}
  if((fungsi&&/\bini\b/i.test(teks))||/\bsedang\b.*\bdi\b|\bhalaman (ini )?apa\b/i.test(teks)){out.textContent=`Kamu sedang di ${labelMenu(halaman)}. ${FUNGSI[halaman]||''}`;return}
  const tbl=cariTombol(teks);
  if(tbl){out.innerHTML=p(`Tombol "${tbl[0]}" untuk ${tbl[2]}.`)+tombol(tbl[1]);return}
  if(!tk.length){out.textContent='Ketik dulu, misalnya "buka absensi", nama siswa, atau "cara input nilai".';return}
  const menu=cariMenu(teks),[faq,skor]=cariFaq(tk),perintah=/\b(buka|menu|halaman)\b/i.test(teks);
  const daftar=(awal,L)=>p(awal)+L.slice(0,3).filter(x=>x[3]===L[0][3]).map(x=>tombol(x[0])).join('');
  if(fungsi&&menu.length){const k=menu[0][0];out.innerHTML=p(FUNGSI[k])+tombol(k);return}
  if(faq&&!perintah&&(howto||skor>=2)){out.innerHTML=p(faq.t)+tombol(faq.menu);return}
  if(howto&&menu.length){const k=menu[0][0];out.innerHTML=p(FUNGSI[k])+tombol(k);return}
  if(perintah&&menu.length){out.innerHTML=daftar('Meong, ini dia:',menu);return}
  let sis=[];try{await loadSiswa();sis=cariSiswa(tk)}catch{}
  if(sis.length===1){out.textContent=`Ini catatan ${sis[0].nama} di Home.`;panelTutup();return tampilSiswa(sis[0])}
  if(sis.length>1){out.innerHTML=p('Siswa yang cocok:')+sis.slice(0,5).map(s=>`<button type="button" class="sec" data-siswa="${s.id}" style="width:100%;justify-content:flex-start;margin-top:4px">${esc(s.nama)} · ${esc(rn(s.rombel_id))}</button>`).join('');return}
  if(menu.length){out.innerHTML=daftar('Ketemu:',menu);return}
  if(faq){out.innerHTML=p(faq.t)+tombol(faq.menu);return}
  out.textContent='Maaf, aku belum tahu jawabannya. Coba tanya nama menu, nama tombol, nama siswa, atau "cara input nilai".';
 }
 const labelMenu=k=>{const m=daftarMenu().find(x=>x[0]===k);return m?(m[2]?m[2]+' > ':'')+m[1]:k};
 // cari siswa dari kata yang diketik: semua kata nama harus muncul (atau setengahnya bila nama panjang)
 function cariSiswa(tk){
  const kata=s=>s.nama.toLowerCase().split(/\s+/).filter(x=>x.length>1);
  const pas=st.siswa.filter(s=>{const w=kata(s);return w.length&&w.every(x=>tk.includes(x))});
  if(pas.length)return pas;
  return st.siswa.filter(s=>{const w=kata(s),n=w.filter(x=>tk.includes(x)).length;return n>0&&n>=Math.ceil(w.length/2)});
 }
 // buka Home dengan grafik siswa, lalu tempel kartu catatan, nilai, presensi, hafalan
 async function tampilSiswa(s){
  st.g={rid:s.rombel_id,sid:s.id};
  panelTutup();
  await go('dashboard');
  const[y1,y2]=TA.split('/'),dari=y1+'-07-01',sampai=y2+'-07-01';
  const[nl,hf,cat,pr]=await Promise.all([
   all(()=>sb.from('nilai').select('siswa_id,jenis_id,nilai').eq('siswa_id',s.id).eq('mapel_id',st.mapel.id)),
   all(()=>sb.from('hafalan').select('surat,status').eq('siswa_id',s.id)),
   q(sb.from('catatan').select('tanggal,tipe,isi').eq('siswa_id',s.id).order('tanggal',{ascending:false}).limit(5)),
   all(()=>sb.from('presensi').select('status').eq('siswa_id',s.id).gte('tanggal',dari).lt('tanggal',sampai))]);
  const J=tanpaTugas(),av=rekap(nl)[s.id]||{},c={H:0,I:0,S:0,A:0},hc=hitungH(hf);
  pr.forEach(x=>{if(x.status in c)c[x.status]++});
  const card=document.createElement('div');card.className='card';card.id='miko-siswa';
  card.innerHTML=`<div class="head"><div><h2>${esc(s.nama)}</h2><small style="color:var(--mut)">Kelas ${esc(rn(s.rombel_id))} · ${esc(TA)}</small></div><button type="button" class="sec">Tutup</button></div>
   <div class="duo">
    <div class="card" style="margin:0"><b>Nilai</b>${J.filter(j=>av[j.id]!=null).map(j=>`<div class="item"><span>${esc(j.nama)}</span><b>${fmt(av[j.id])}</b></div>`).join('')||'<div class="empty">Belum ada nilai.</div>'}<p style="margin:8px 0 0">Nilai akhir: <b>${fmt(akhir(av,J))}</b></p></div>
    <div class="card" style="margin:0"><b>Presensi</b><div class="item"><span>Hadir</span><b>${c.H}</b></div><div class="item"><span>Izin</span><b>${c.I}</b></div><div class="item"><span>Sakit</span><b>${c.S}</b></div><div class="item"><span>Alpa</span><b>${c.A}</b></div></div>
    <div class="card" style="margin:0"><b>Hafalan</b><div class="item"><span>A / B / C</span><b>${hc.A} / ${hc.B} / ${hc.C}</b></div></div>
    <div class="card" style="margin:0"><b>Catatan terbaru</b>${cat.map(x=>`<div class="item"><span>${esc(x.tanggal)} · ${esc(TP[x.tipe]||'')}</span><span>${esc(x.isi)}</span></div>`).join('')||'<div class="empty">Belum ada catatan.</div>'}</div>
   </div>`;
  card.querySelector('button').onclick=()=>card.remove();
  $('#main').prepend(card);
  const g=$('#grafik');if(g)card.after(g);
  window.scrollTo(0,0);
 }
 const pasangTampil=on=>{hewan.classList.toggle('sembunyi',on);try{localStorage.setItem('miko-sembunyi',on?'1':'')}catch{}};
 const buka=document.createElement('button');buka.id='miko-buka';buka.type='button';buka.textContent='Tampilkan MIKO';buka.setAttribute('aria-label','Tampilkan MIKO');buka.onclick=()=>pasangTampil(false);hewan.append(buka);
 const chip=document.createElement('button');chip.type='button';chip.id='miko-chip';chip.textContent='MIKO';chip.setAttribute('aria-label','Buka panel MIKO');chip.hidden=true;chip.onclick=()=>panelBuka();hewan.append(chip);
 panel.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-tutup'))return panelTutup();
  if(b.dataset.buka){tambahBeban(1);panelTutup();return go(b.dataset.buka)}
  if(b.dataset.siswa){const s=st.siswa.find(x=>x.id===b.dataset.siswa);if(s)return tampilSiswa(s)}
  if(b.dataset.makan)return makan(b.dataset.makan);
  const a=b.dataset.aksi;
  if(a==='menu'){const m=$('#miko-menu',panel);m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)}
  if(a==='minum'){panelTutup();minum()}
  if(a==='feed'){const m=$('#miko-makan',panel);m.hidden=!m.hidden}
  if(a==='chat'){const f=$('#miko-chat',panel);f.hidden=!f.hidden;if(!f.hidden)$('#miko-tanya',panel).focus()}
  if(a==='play'){main();beri({senang:15,energi:-10,sayang:5})}
  if(a==='pet'){berhenti();beri({sayang:15,senang:5});bubble(pilih(['Purr... purr... nyaman sekali!','Di situ, enak sekali...','Meong, lagi dong!']));tahan('senang',2200)}
  if(a==='sleep'){panelTutup();berhenti();beri({energi:20});bubble(pilih(['Zzz... selamat malam.','Hoaam... bangunkan nanti ya.','Ke kasur dulu...']));tidur(20000)}
  if(a==='groom'){berhenti();beri({bersih:10,sayang:4});bubble(pilih(['Rrr... bulu jadi rapi!','Enak sekali disisir!']));tahan('jilat',2400)}
  if(a==='gaya'){panelTutup();window.aturKucing('miko')}
  if(a==='kecil'){const k=el.classList.toggle('kecil');try{localStorage.setItem('miko-kecil',k?'1':'')}catch{}}
  if(a==='sembunyi'){panelTutup();pasangTampil(true)}
  if(a==='clean'){if(!M.kx.length)return bubble('Sudah bersih kok!');M.kx=[];gambarKotoran();beri({bersih:35});bubble(pilih(['Makasih sudah dibersihkan!','Wangi lagi, meong!','Bersih! Kamu memang hebat.']))}
 };
 $('#miko-cari',panel).oninput=e=>{const q_=e.target.value.trim();$('#miko-hasil',panel).innerHTML=!q_?'':cariMenu(q_).slice(0,4).map(([k])=>`<button type="button" class="sec" data-buka="${k}">${esc(labelMenu(k))}</button>`).join('')||'<small style="color:var(--mut)">Tidak ada menu yang cocok.</small>'};
 $('#miko-chat',panel).onsubmit=e=>{e.preventDefault();jawab($('#miko-tanya',panel).value)};

 const isian=e=>e?.matches?.('input,select,textarea')&&!hewan.contains(e);
 document.addEventListener('focusin',e=>{if(!isian(e.target))return;el.classList.add('minggir');sembunyiBola();berhenti();const[,kanan,,bawah]=bidang();ke(kanan,bawah)});
 document.addEventListener('focusout',e=>{if(!isian(e.relatedTarget))el.classList.remove('minggir')});
 let seret=null,geser=false;
el.addEventListener('pointerdown',e=>{if(e.button>0)return;const r=el.getBoundingClientRect();seret={dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY};try{el.setPointerCapture(e.pointerId)}catch{}});
el.addEventListener('pointermove',e=>{if(!seret)return;
 if(!geser){if(Math.hypot(e.clientX-seret.x,e.clientY-seret.y)<8)return;geser=true;berhenti();sibuk=true;panelTutup();gaya('kaget')}
 const[kiri,kanan,atas,bawah]=bidang();tata(Math.min(kanan,Math.max(kiri,e.clientX-seret.dx)),Math.min(bawah,Math.max(atas,e.clientY-seret.dy)),0)});
const selesaiSeret=()=>{if(!seret)return;seret=null;if(geser){sibuk=false;gaya('idle');jeda();setTimeout(()=>geser=false,50)}};
el.addEventListener('pointerup',selesaiSeret);el.addEventListener('pointercancel',selesaiSeret);
el.onclick=()=>{
  if(geser)return;
  if(el.dataset.s==='marah')return bubble('Grrr! Aku masih marah!');
  if(el.dataset.s==='tidur'){panelTutup();return sapa()}
  if(panel.classList.contains('buka'))return panelTutup();
  sapa();panelBuka()};
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}};
 window.addEventListener('resize',()=>{posMangkuk();gambarKotoran();if(sibuk)return;const[kiri,kanan,atas,bawah]=bidang(),[x,y]=posisi();tata(Math.min(kanan,Math.max(kiri,x)),Math.min(bawah,Math.max(atas,y)),0)});

 try{if(localStorage.getItem('miko-kecil'))el.classList.add('kecil');if(localStorage.getItem('miko-sembunyi'))pasangTampil(true)}catch{}
 const cekTembus=()=>{if(document.hidden||seret)return;
  const[x,y]=posisi(),t=!hewan.classList.contains('sembunyi')&&!panel.classList.contains('buka')&&menutupi(x,y,el.offsetWidth*(el.classList.contains('kecil')?.6:1),'button,input,select,textarea,a,label,summary');
  el.classList.toggle('tembus',t);chip.hidden=!t};
 setInterval(cekTembus,700);
 posMangkuk();gambarMangkuk();gambarKotoran();susut();panelBar();
 setInterval(()=>{susut();gambarMangkuk();cekKotoran();if(panel.classList.contains('buka'))panelBar()},6e4);
 addEventListener('pagehide',simpan);
 const[,kanan0,,bawah0]=bidang();tata(kanan0-40,bawah0,0);
 setTimeout(()=>bubble(pilih(['Meooong! Akhirnya kamu datang!','Aku di sini, jalan-jalan dulu ya.'])),1500);
 setTimeout(()=>{if(!sibuk)jeda()},1200); // jangan batalkan kegiatan yang sudah dimulai
}

// --- kucing keyboard (Kibo) dan pengaturan tampilan kedua kucing ---
(function(){
 const $1=s=>document.querySelector(s),auth=$1('#auth'),form=$1('#af'),sandi=$1('#sandi');
 if(!form||!sandi)return;
 const KEY='kucing-gaya',AWAL={miko:{bulu:'#ffffff',iris:'#f2b33d',corak:'#f59325',gemuk:1},kibo:{bulu:'#c9ced8',iris:'#2f9e8f',corak:'#8b93a5',gemuk:1}};
 let G={};try{G=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 const simpan=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};

 const T='stroke="#6b5a52" stroke-width="1.6"',BULU='style="fill:var(--bulu,#c9ced8)"',CORAK='style="fill:var(--corak,#8b93a5)"';
 const mata=x=>`<ellipse cx="${x}" cy="52" rx="11" ry="13" fill="#fff" ${T}/><g class="pupil"><ellipse cx="${x}" cy="53" rx="8" ry="10" style="fill:var(--iris,#2f9e8f)"/><ellipse cx="${x}" cy="53" rx="4.500" ry="7" fill="#12201e"/><circle cx="${x+3}" cy="48" r="3" fill="#fff"/></g>`;
 const cakar=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="13" fill="#fff" ${T}/><path d="M${x-5} ${y-11}v7M${x+5} ${y-11}v7" ${T} stroke-linecap="round"/>`;
 const lengan=(d,x)=>`<path d="${d}" fill="none" stroke="#6b5a52" stroke-width="19" stroke-linecap="round"/><path d="${d}" fill="none" style="stroke:var(--bulu,#c9ced8)" stroke-width="16" stroke-linecap="round"/>${cakar(x,52)}`;
 const BARIS=[['1234567890⌫',0],['qwertyuiop',.5],['asdfghjkl↵',.75],['zxcvbnm,.@',1],[' ',3]],POS={};
 const tepi=y=>[26-(y-108)*.27,166+(y-108)*.27];
 // diputar 180°: keyboard menghadap kucing (spasi di dekat badannya, angka di dekat pengguna)
 let tuts='';BARIS.forEach(([huruf,geser],b)=>{const y=144-b*8,[a,z]=tepi(y+3),u=(z-a-6)/11;
  [...huruf].forEach((c,k)=>{const w=c===' '?u*5:u,x=z-3-(geser+k)*u-w;POS[c]=[x+w/2,y+3];tuts+=`<rect class="tuts" data-k="${c}" x="${x+.6}" y="${y}" width="${w-1.2}" height="6.400" rx="1.500"/>`})});
 const kotak=document.createElement('div');kotak.id='miko-kibor';kotak.tabIndex=0;kotak.setAttribute('role','button');kotak.setAttribute('aria-label','Kucing keyboard. Geser untuk memindahkan, ketuk kepala untuk mengelus, ketuk badan untuk mengubah tampilan.');
 kotak.innerHTML=`<svg viewBox="0 0 216 160" aria-hidden="true">
  <g transform="translate(16 0)"><g class="gemuk"><path d="M34 112q-30 0-24-34" fill="none" style="stroke:var(--corak,#8b93a5)" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="80" cy="102" rx="48" ry="32" ${BULU} ${T}/><ellipse cx="80" cy="100" rx="26" ry="24" fill="#fff"/></g>
  <g class="muka"><g class="kpl"><path d="M42 34 40 4q8-2 30 18zM118 34l2-30q-8-2-30 18z" ${CORAK} ${T} stroke-linejoin="round"/><path d="M47 27l-1-15 14 10zM113 27l1-15-14 10z" fill="#ffb3ba"/>
  <path d="M80 17c32 0 48 18 47 38q6 8-2 13c-4 16-22 24-45 24s-41-8-45-24q-8-5-2-13c-1-20 15-38 47-38z" ${BULU} ${T}/>
  <path d="M70 19l4 14 4-15M86 18l2 15 5-13M112 30q12 10 13 24q-12-4-18-18z" ${CORAK}/><ellipse cx="80" cy="74" rx="24" ry="15" fill="#fff"/>
  <g class="mb">${mata(62)}${mata(98)}</g>
  <path class="ms" d="M51 55q11-15 22 0M87 55q11-15 22 0" fill="none" stroke="#3b2418" stroke-width="3.500" stroke-linecap="round"/>
  <ellipse cx="46" cy="68" rx="7" ry="4" fill="#ff8fa3" opacity=".45"/><ellipse cx="114" cy="68" rx="7" ry="4" fill="#ff8fa3" opacity=".45"/>
  <path d="M76 66h8l-4 5z" fill="#f2708a"/><path d="M72 76q4 5 8-1q4 6 8 1" fill="none" ${T} stroke-linecap="round"/>
  <path d="M45 72l-20-2M45 77l-18 4M115 72l20-2M115 77l18 4" stroke="#8b93a5" stroke-width="1.200" stroke-linecap="round"/></g></g></g>
  </g><path d="M26 108H166L178 152H14Z" fill="#1f2a44" ${T} stroke-linejoin="round"/><path d="M14 152H178v4q0 3-4 3H18q-4 0-4-3z" fill="#111a30"/>${tuts}
  <rect x="182" y="104" width="32" height="48" rx="8" fill="#3b4a6b" opacity=".85"/>
  <g class="ikut"><rect x="188" y="112" width="20" height="32" rx="10" fill="#f1f5f9" ${T}/><path class="kiri" d="M198 112q-10 0-10 13h10z" fill="#cbd5e1"/><path d="M198 112v13M188 125h20" fill="none" ${T}/></g>
  <circle class="riak" cx="193" cy="119" r="8" fill="none" stroke="#6ee7b7" stroke-width="2.500"/>
  <g class="turun">${['ki','ka'].map(n=>`<g class="${n}"><path class="os" fill="none" stroke="#6b5a52" stroke-width="15" stroke-linecap="round"/><path class="os" fill="none" style="stroke:var(--bulu,#c9ced8)" stroke-width="12" stroke-linecap="round"/><g class="telapak"><ellipse rx="10" ry="8" fill="#fff" ${T}/><path d="M-3.500 2v5M3.500 2v5" ${T} stroke-linecap="round"/></g></g>`).join('')}</g>
  <g transform="translate(16 0)"><g class="naik">${lengan('M38 100Q30 72 60 54',62)}${lengan('M122 100Q130 72 100 54',98)}</g></g>
 </svg>`;
 const css=document.createElement('style');css.textContent=`
#miko-kibor{position:relative;width:204px;margin:0 auto 4px;touch-action:none;cursor:grab;user-select:none}
#miko-kibor.lepas{position:fixed;margin:0;z-index:6}
#miko-kibor.app{width:146px}
#miko-kibor[hidden]{display:none}
#miko-kibor svg{display:block;width:100%;overflow:visible;pointer-events:none}
#miko-kibor .gemuk{transform-origin:80px 100px;transform:scaleX(var(--gemuk,1))}
#miko-kibor .muka{transform-origin:80px 50px;transform:scale(calc(.7 + var(--gemuk,1) * .3),1)}
#miko-kibor .kpl{transform-origin:80px 90px}
#miko-kibor .ikut{transform:translate(var(--tx,0px),var(--ty,0px))}
#miko-kibor .tuts{fill:#f8fafc}
#miko-kibor .tuts.tekan{fill:#34d399;transform:translateY(1.500px)}
#miko-kibor .telapak{transition:transform .06s}
#miko-kibor.klik .kiri{fill:#34d399}
#miko-kibor .riak{opacity:0}
#miko-kibor.klik .riak{opacity:1}
#miko-kibor .ms{display:none}
#miko-kibor.elus .mb{display:none}
#miko-kibor.elus .ms{display:inline}
#miko-kibor.elus .kpl{animation:gosok-kibo .9s ease-in-out infinite alternate}
#miko-kibor .huruf{position:absolute;left:0;right:0;top:18%;height:0;pointer-events:none}
#miko-kibor .huruf span{position:absolute;transform:translate(-50%,-100%);min-width:26px;padding:2px 6px;border-radius:8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;font:700 .95rem/1.3 system-ui,sans-serif;text-align:center;animation:naik-huruf .8s ease-out forwards}
#miko-kibor .hati{position:absolute;left:66%;top:4%;color:#f43f5e;font-size:1.3rem;pointer-events:none;opacity:0}
#miko-kibor.elus .hati{animation:naik-huruf 1.2s ease-out infinite}
@keyframes gosok-kibo{from{transform:translate(-3px,4px) rotate(-8deg)}to{transform:translate(3px,2px) rotate(8deg)}}
@keyframes naik-huruf{0%{opacity:0;translate:0 8px}20%{opacity:1}100%{opacity:0;translate:0 -34px}}
#miko-kibor .pupil{transform:translate(var(--kx,0px),var(--ky,0px));transition:transform .12s}
#miko-kibor .naik,#miko-kibor .turun{transition:opacity .2s,transform .25s}
#miko-kibor .naik{opacity:0;transform:translateY(34px)}
#miko-kibor.tutup .naik{opacity:1;transform:none}
#miko-kibor.tutup .turun{opacity:0}
#kucing-atur{width:min(320px,calc(100% - 32px));margin:auto;padding:18px;border:0;border-radius:20px;background:var(--solid,#fff);color:var(--ink,#14213d);box-shadow:0 24px 60px -20px rgba(0,0,0,.6)}
#kucing-atur::backdrop{background:rgba(0,0,0,.5)}
#kucing-atur label{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;margin-top:6px}
#kucing-atur input[type=color]{width:64px;height:44px;padding:2px;flex:none}
#kucing-atur input[type=range]{width:150px;min-height:44px}
#kucing-atur input[type=checkbox]{width:24px;height:24px;flex:none}
#kucing-atur select{width:auto;min-height:44px}
@media(prefers-reduced-motion:reduce){#miko-kibor *{transition:none!important;animation:none!important}}
@media print{#miko-kibor,#kucing-atur{display:none!important}}`;
 document.head.append(css);

 const tangan={ki:{bahu:[68,86],kunci:null},ka:{bahu:[124,86],kunci:null}};
 let mx=0,my=0,klik=0;
 function gambar(){for(const n in tangan){const t=tangan[n],[sx,sy]=t.bahu;
   // telapak sedikit di atas tombol supaya tombol yang ditekan tetap terlihat
   const[px,py]=t.kunci?[t.kunci[0],t.kunci[1]-7]:n==='ki'?POS.j.map((v,i)=>v-[0,7][i]):[198+mx,137+my-klik];
   const d=`M${sx} ${sy}Q${sx+(n==='ki'?-18:18)} ${(sy+py)/2} ${px} ${py}`;
   kotak.querySelectorAll(`.${n} .os`).forEach(p=>p.setAttribute('d',d));
   kotak.querySelector(`.${n} .telapak`).style.transform=`translate(${px}px,${py}px)`}}
 let tLepas,tKanan;
 function ketuk(c){const r=kotak.querySelector(`.tuts[data-k="${CSS.escape(c)}"]`),p=POS[c];if(!r)return;
  const n=p[0]<96?'ki':'ka';tangan[n].kunci=p;gambar();
  kotak.querySelectorAll('.tuts.tekan').forEach(x=>x.classList.remove('tekan'));r.classList.add('tekan');
  clearTimeout(tLepas);tLepas=setTimeout(()=>r.classList.remove('tekan'),180);
  clearTimeout(tKanan);tKanan=setTimeout(()=>{tangan.ki.kunci=tangan.ka.kunci=null;gambar()},900)}
 gambar();

 // tampilan: variabel CSS saja. MIKO beserta panelnya ada di #hewan, Kibo di kotaknya sendiri
 const pakai=()=>{for(const[n,el]of[['miko',$1('#hewan')],['kibo',kotak]]){if(!el)continue;const g={...AWAL[n],...G[n]};
  for(const k in AWAL[n])g[k]===AWAL[n][k]?el.style.removeProperty('--'+k):el.style.setProperty('--'+k,g[k])}
  kotak.hidden=!!G.sembunyi};

 // letak: sebelum digeser, di layar masuk ikut alur formulir; sesudah digeser, di titik pilihan pengguna
 const tempat=document.createComment('kibo');form.prepend(tempat);
 const jepit=(v,maks)=>Math.max(0,Math.min(maks,v));
 const letak=()=>{const masuk=!auth.hidden,app=!$1('#app').hidden,l=masuk?'masuk':'app',p=G[l];
  kotak.classList.toggle('app',app);kotak.classList.toggle('lepas',!!p||!masuk);
  if(masuk&&!p){tempat.after(kotak);kotak.style.left=kotak.style.top='';return}
  if(!masuk&&!app){kotak.remove();return}
  document.body.append(kotak);
  const w=kotak.offsetWidth,h=kotak.offsetHeight;
  kotak.style.left=jepit(p?p[0]*innerWidth:(innerWidth>=900?248:4),innerWidth-w)+'px';
  kotak.style.top=jepit(p?p[1]*innerHeight:innerHeight-h-140,innerHeight-h)+'px'};

 let seret=null;
 kotak.addEventListener('pointerdown',e=>{if(e.button>0)return;const r=kotak.getBoundingClientRect();seret={dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY,geser:false};try{kotak.setPointerCapture(e.pointerId)}catch{}});
 kotak.addEventListener('pointermove',e=>{if(!seret)return;
  if(!seret.geser){if(Math.hypot(e.clientX-seret.x,e.clientY-seret.y)<8)return;seret.geser=true;kotak.classList.add('lepas');document.body.append(kotak);try{kotak.setPointerCapture(e.pointerId)}catch{}}
  kotak.style.left=jepit(e.clientX-seret.dx,innerWidth-kotak.offsetWidth)+'px';kotak.style.top=jepit(e.clientY-seret.dy,innerHeight-kotak.offsetHeight)+'px'});
 kotak.addEventListener('pointerup',e=>{if(!seret)return;const g=seret.geser;seret=null;
  if(!g)return diKepala(e)?elusKibo(1800):window.aturKucing('kibo');
  G[auth.hidden?'app':'masuk']=[parseFloat(kotak.style.left)/innerWidth,parseFloat(kotak.style.top)/innerHeight];simpan()});
 kotak.addEventListener('pointercancel',()=>{seret=null;letak()});
 kotak.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();window.aturKucing('kibo')}});

 // mata mengikuti penunjuk
 const lirik=(x,y)=>{const r=kotak.getBoundingClientRect(),dx=x-r.left-r.width*.44,dy=y-r.top-r.height*.33,j=Math.hypot(dx,dy)||1,k=Math.min(1,j/90)*3.500;
  kotak.style.setProperty('--kx',dx/j*k+'px');kotak.style.setProperty('--ky',dy/j*k+'px')};
 const tikus=e=>{mx=(e.clientX/innerWidth-.5)*8;my=(e.clientY/innerHeight-.5)*6;kotak.style.setProperty('--tx',mx+'px');kotak.style.setProperty('--ty',my+'px');gambar()};
 for(const ev of['pointermove','pointerdown'])document.addEventListener(ev,tikus,{passive:true});
 // elus kepala: kursor di atas kepala, atau ketuk kepala di layar sentuh
 const diKepala=e=>{const r=kotak.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*216,y=(e.clientY-r.top)/r.height*160;return x>50&&x<142&&y>4&&y<92};
 let tElus;
 const elusKibo=ms=>{kotak.classList.add('elus');clearTimeout(tElus);tElus=setTimeout(()=>kotak.classList.remove('elus'),ms)};
 document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!seret&&!kotak.hidden&&diKepala(e))elusKibo(700)},{passive:true});
 for(const ev of['pointermove','pointerdown'])document.addEventListener(ev,e=>lirik(e.clientX,e.clientY),{passive:true});

 // menutup mata saat kata sandi tersembunyi diisi; ikut mengetik saat pengguna mengetik
 const atur=()=>{const a=document.activeElement;
  kotak.classList.toggle('tutup',a?.type==='password'||(!auth.hidden&&sandi.type==='password'&&(a===sandi||!!sandi.value)))};
 document.addEventListener('input',e=>{const t=e.target;atur();
  if(!t.matches?.('input:not([type=color],[type=range],[type=checkbox],[type=file]),textarea'))return;
  pop(t,e);
  const r=t.getBoundingClientRect();lirik(r.left+Math.min(r.width,t.value.length*9),r.top+r.height/2)});
 for(const ev of['focusin','focusout','change'])document.addEventListener(ev,()=>setTimeout(atur));
 new MutationObserver(atur).observe(sandi,{attributeFilter:['type']});
 form.addEventListener('reset',()=>setTimeout(atur));

 const d=document.createElement('dialog');d.id='kucing-atur';d.setAttribute('aria-label','Ubah tampilan kucing');
 d.innerHTML=`<b>Tampilan kucing</b>
  <label>Kucing<select name="siapa"><option value="miko">MIKO</option><option value="kibo">Kucing keyboard</option></select></label>
  <label>Warna bulu<input type="color" name="bulu"></label><label>Warna corak<input type="color" name="corak"></label><label>Warna mata<input type="color" name="iris"></label>
  <label>Kurus / gemuk<input type="range" name="gemuk" min="0.8" max="1.25" step="0.05"></label>
  <label>Tampilkan kucing keyboard<input type="checkbox" name="tampil"></label>
  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button type="button" class="sec" data-a="awal">Warna asli</button><button type="button" class="sec" data-a="letak">Letak semula</button><button type="button" data-a="tutup" style="flex:1">Selesai</button></div>`;
 document.body.append(d);
 const huruf=document.createElement('div');huruf.className='huruf';huruf.setAttribute('aria-hidden','true');
 const hati=document.createElement('span');hati.className='hati';hati.textContent='♥';hati.setAttribute('aria-hidden','true');
 kotak.append(huruf,hati);
 // pop-up huruf. Isian kata sandi selalu jadi titik, juga saat sedang ditampilkan
 const pop=(t,e)=>{const rahasia=t.type==='password'||t===sandi||t.name==='pw';
  const c=e.inputType?.startsWith('delete')?'⌫':e.inputType?.startsWith('insertLineBreak')?'↵':rahasia?'•':Array.from(e.data||'').pop();
  if(!c)return;
  // kata sandi: tombol acak, supaya huruf aslinya tidak bisa ditebak dari keyboard kucing
  ketuk(rahasia&&c==='•'?'qwertyuiopasdfghjklzxcvbnm'[Math.random()*26|0]:c.toLowerCase());
  const x=document.createElement('span');x.textContent=c===' '?'␣':c;x.style.left=18+Math.random()*44+'%';
  huruf.append(x);while(huruf.children.length>6)huruf.firstChild.remove();setTimeout(()=>x.remove(),800)};
 let tKlik;
 document.addEventListener('pointerdown',()=>{kotak.classList.add('klik');klik=4;gambar();clearTimeout(tKlik);tKlik=setTimeout(()=>{kotak.classList.remove('klik');klik=0;gambar()},220)},{passive:true,capture:true});
 const f=n=>d.querySelector(`[name=${n}]`);
 const isi=()=>{const g={...AWAL[f('siapa').value],...G[f('siapa').value]};for(const k in g)f(k).value=g[k];f('tampil').checked=!G.sembunyi};
 window.aturKucing=siapa=>{f('siapa').value=siapa;isi();if(!d.open)d.showModal()};
 d.addEventListener('input',e=>{const n=e.target.name,s=f('siapa').value;
  if(n==='siapa')return isi();
  if(n==='tampil'){G.sembunyi=!e.target.checked;pakai();letak()}else{(G[s]??={})[n]=n==='gemuk'?+e.target.value:e.target.value;pakai()}
  simpan()});
 d.addEventListener('click',e=>{const a=e.target.dataset.a;
  if(a==='tutup')d.close();
  if(a==='awal'){delete G[f('siapa').value];pakai();isi();simpan()}
  if(a==='letak'){delete G.masuk;delete G.app;simpan();letak()}});

 const layar=()=>{letak();pakai();atur()};
 for(const el of[auth,$1('#app')])new MutationObserver(layar).observe(el,{attributeFilter:['hidden']});
 addEventListener('resize',()=>{if(!seret)letak()});
 layar();
})();
