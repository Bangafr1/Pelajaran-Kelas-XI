var B=function(t,ps){
var s="<div class=box><h4>"+t+"</h4>";
ps.forEach(function(p){s+="<p>"+p+"</p>";});
return s+"</div>";
};
var DATA={
ekonomi:{t:"📊 BUPENA Ekonomi",c:"6 Bab • Komplit",w:"#ff9800",isi:
B("Bab 1: Badan Usaha — Komplit",[
"Pengertian: Kesatuan yuridis & ekonomis cari untung dengan produksi barang/jasa.",
"BUMN: Milik negara, modal APBN. Tujuan: untung + pelayanan publik. Contoh: PLN, Pertamina, Telkom, Garuda, Mandiri, BRI.",
"BUMS: Milik swasta. Tujuan utama cari untung. Contoh: Djarum, Indofood, Astra, Gojek.",
"BUMD: Milik pemda. Contoh: Bank BJB, Bank Jatim, PDAM. Tujuan: PAD + pelayanan daerah.",
"Koperasi: Milik anggota, asas kekeluargaan, UU 25/1992. Prinsip: sukarela, 1 anggota 1 suara, SHU dibagi sesuai jasa. Jenis: Simpan Pinjam, Konsumsi, Produksi, Jasa.",
"PT: Modal dibagi saham. Tanggung jawab terbatas sebesar saham. Dipimpin direksi + komisaris.",
"CV: Sekutu Aktif (urus + tanggung jawab tidak terbatas) + Sekutu Pasif (hanya modal, tanggung jawab terbatas).",
"Firma: Semua sekutu aktif, semua tanggung jawab tidak terbatas termasuk harta pribadi.",
"TRIK: BUMN=Negara, BUMS=Swasta, BUMD=Daerah. Soal SHU = Koperasi. Soal saham = PT."
])
+B("Bab 2: Pendapatan Nasional — Komplit",[
"Pengertian: Total nilai barang & jasa AKHIR negara dalam 1 tahun. Bukan total semua transaksi, biar ga double hitung.",
"Manfaat: 1) Ukur kemakmuran, 2) Bandingkan antar negara, 3) Dasar bikin APBN, 4) Lihat struktur ekonomi.",
"GDP: Nilai barang/jasa DI DALAM negeri, siapapun yang buat. Pabrik Toyota di Indonesia masuk GDP Indonesia walau pemiliknya Jepang.",
"GNP: Nilai barang/jasa oleh WARGA NEGARA, dimanapun berada. TKI di Arab masuk GNP Indonesia.",
"RUMUS: GNP = GDP - Pendapatan Neto Luar Negeri. NNP = GNP - Penyusutan. NNI = NNP - Pajak Tidak Langsung + Subsidi.",
"PI & DI: PI = NNI - (Laba ditahan + Iuran Jamsos + Pajak Perusahaan) + Transfer. DI = PI - Pajak Langsung.",
"Per Kapita: Pendapatan Nasional / Jumlah Penduduk. Contoh: 10 Triliun / 200 juta = 50.000.",
"Metode: 1) Produksi, 2) Pendapatan (upah+sewa+bunga+laba), 3) Pengeluaran (C+I+G+X-M).",
"Contoh Soal: GDP 500, WNA di dalam 50, WNI di luar 30 = GNP = 500-(50-30)=480."
])
+B("Bab 3: Pertumbuhan & Pembangunan — Komplit",[
"Pertumbuhan: Kenaikan produksi / GDP riil. Fokus: KUANTITAS.",
"Pembangunan: Pertumbuhan + kualitas hidup: pendidikan, kesehatan, kemiskinan turun, pemerataan. Fokus: KUALITAS + KUANTITAS.",
"Faktor: SDA, SDM terampil, modal, teknologi, kewirausahaan, stabilitas politik.",
"Negara Maju: Per kapita tinggi (lebih dari 13.000), pengangguran rendah, teknologi maju, harapan hidup tinggi, industri dominan.",
"Negara Berkembang: Per kapita rendah-menengah, pengangguran tinggi, masih bergantung pertanian. Indonesia masih berkembang.",
"Teori: Adam Smith (SDA+SDM+modal), Harrod-Domar (investasi & tabungan), Schumpeter (inovasi), Rostow (5 tahap: tradisional - lepas landas - kedewasaan - konsumsi massal).",
"Dampak: Positif: lapangan kerja nambah. Negatif: kesenjangan kaya-miskin, lingkungan rusak.",
"TRIK: Kualitas hidup naik = Pembangunan. GDP naik 5 persen = Pertumbuhan."
])
+B("Bab 4: Ketenagakerjaan — Komplit",[
"Tenaga Kerja: Penduduk 15-64 tahun siap bekerja.",
"Angkatan Kerja: Yang BEKERJA + yang SEDANG CARI KERJA. Bukan angkatan: pelajar, ibu rumah tangga yang ga cari kerja, pensiunan.",
"Pengangguran Terbuka: Tidak bekerja DAN aktif cari kerja. Ini yang dihitung BPS.",
"Terselubung: Bekerja tapi tidak produktif. Contoh: 10 orang di sawah padahal cukup 5 orang.",
"Struktural: Skill tidak sesuai lowongan. Solusi: pelatihan / vokasi.",
"Musiman: Karena musim. Contoh: petani saat paceklik.",
"Friksional: Baru lulus / baru resign, lagi cari yang lebih cocok. Wajar & sementara.",
"Siklikal: Karena resesi, banyak PHK. Contoh: saat Covid.",
"Teknologi: Mesin/robot gantikan manusia. Contoh: kasir diganti self-checkout.",
"Cara Atasi: Pendidikan & BLK, wirausaha / UMKM, investasi padat karya, transmigrasi, info lowongan merata.",
"Rumus TPT: TPT = (Pengangguran / Angkatan Kerja) x 100 persen."
])
+B("Bab 5: Inflasi — Komplit",[
"Pengertian: Kenaikan harga barang/jasa secara UMUM & TERUS MENERUS. Diukur pakai IHK.",
"Ringan: Kurang dari 10 persen/tahun, masih aman. Sedang: 10-30 persen. Berat: 30-100 persen. Hiper: Lebih dari 100 persen. Contoh: Zimbabwe.",
"Demand Pull: Permintaan lebih besar dari penawaran. Contoh: Lebaran, semua beli baju + makanan, stok habis, harga naik.",
"Cost Push: Biaya produksi naik. Contoh: BBM naik = ongkos kirim naik = harga barang naik.",
"Inflasi Impor: Harga barang impor naik karena rupiah melemah / harga dunia naik.",
"Dampak: Positif (ringan): produsen untung. Negatif: daya beli turun, tabungan tergerus, miskin makin miskin.",
"Atasi: Moneter: BI naikin suku bunga, jual SBI, naikin GWM. Fiskal: naikin pajak, kurangi belanja. Riil: tambah produksi, operasi pasar.",
"Contoh: Dulu seblak 5rb, sekarang 10rb, gaji tetap = daya beli turun 50 persen."
])
+B("Bab 6: Moneter & Fiskal — Komplit",[
"Moneter: Kebijakan Bank Indonesia untuk atur jumlah uang beredar. Tujuan: jaga inflasi & stabilkan rupiah.",
"Instrumen: 1) Operasi Pasar Terbuka (jual/beli SBI), 2) Fasilitas Diskonto, 3) GWM, 4) Himbauan Moral, 5) BI Rate.",
"Kontraktif: Saat inflasi: Naikin suku bunga, Jual SBI, Naikin GWM = uang berkurang, harga turun.",
"Ekspansif: Saat pengangguran: Turunin suku bunga, Beli SBI, Turunin GWM = uang nambah.",
"Fiskal: Kebijakan PEMERINTAH lewat APBN: pajak & belanja negara.",
"Instrumen Fiskal: Pajak (PPh, PPN, PBB), Belanja Negara, Subsidi, Utang Negara.",
"Fiskal Kontraktif / Ekspansif: Kontraktif saat inflasi: Naikin pajak, Kurangi belanja. Ekspansif saat pengangguran: Turunin pajak, Naikin belanja.",
"APBN: Anggaran Pendapatan & Belanja Negara. Sumber: Pajak 80 persen+, PNBP, Hibah. Defisit: Belanja lebih besar dari Pendapatan = utang.",
"TRIK: Moneter = BI. Fiskal = Pemerintah. Kontraktif = Kencangkan (inflasi). Ekspansif = Longgarkan (pengangguran)."
])},
fisika:{t:"⚛️ BUPENA Fisika",c:"6 Bab • Komplit",w:"#009688",isi:
B("Bab 1: Gerak Lurus — Komplit",[
"Jarak: Panjang total lintasan. Skalar. Contoh: lari keliling lapangan 400m = jarak 400m.",
"Perpindahan: Awal ke akhir + arah. Vektor. Lari keliling balik ke awal = perpindahan 0 walau jarak 400m.",
"Kelajuan / Kecepatan: Kelajuan = Jarak/waktu. Kecepatan = Perpindahan/waktu (ada arah). Percepatan = Perubahan kecepatan/waktu.",
"GLB: Kecepatan TETAP, a=0. s = v x t. Contoh: mobil di tol 60 km/jam stabil.",
"GLBB: Percepatan TETAP. v = v0 + a.t. s = v0.t + 1/2 a.t kuadrat. v kuadrat = v0 kuadrat + 2.a.s.",
"Jatuh Bebas: v0=0, a=g=10. v=g.t, h=1/2 g.t kuadrat, v kuadrat=2.g.h.",
"Vertikal Ke Atas: v0 ke atas, a=-g. Di titik tertinggi v=0. Waktu naik=v0/g. Tinggi maks=v0 kuadrat/2g.",
"Contoh: v0=0, a=2, t=5 = v=10 m/s, s=25 m. Wajib hafal 3 rumus GLBB!"
])
+B("Bab 2: Parabola & Melingkar — Komplit",[
"Parabola: Gabungan GLB (sumbu X) + GLBB (sumbu Y, gravitasi). Contoh: tendangan bola, lompat jauh.",
"Sumbu X: GLB, vx=v0.cos sudut, TETAP. Jarak X=vx x t.",
"Sumbu Y: GLBB, vy=v0.sin sudut - g.t. Di titik tertinggi vy=0.",
"Titik Tertinggi: t naik=v0.sin sudut/g. H maks=(v0 kuadrat sin kuadrat sudut)/2g.",
"Jarak Terjauh: X maks=(v0 kuadrat sin 2 sudut)/g. Terjauh saat sudut 45 derajat. Sudut 30 dan 60 jaraknya sama!",
"Melingkar: Kelajuan TETAP, kecepatan BERUBAH (arah berubah). Contoh: kipas, jarum jam.",
"Periode & Frekuensi: T=waktu 1 putaran. f=jumlah putaran/detik. f=1/T.",
"Rumus: omega=2 pi f=2 pi /T=v/r. v=omega x r. a=v kuadrat/r=omega kuadrat r. F=m v kuadrat/r.",
"TRIK: r digedein 2x, v tetap = a jadi setengah. v digedein 2x = a jadi 4x!"
])
+B("Bab 3: Hukum Newton — Komplit",[
"Gaya: Tarikan/dorongan yang ubah gerak. Satuan Newton (N). Alat: dinamometer.",
"Gaya Berat: W=m x g, arah ke bawah. Gaya Normal: dari permukaan, tegak lurus. Di lantai datar diam, N=W.",
"Gaya Gesek: f=mu x N, melawan gerak. Statis (diam) lebih besar dari Kinetis (bergerak).",
"Hukum I: Jumlah F=0 = diam tetap diam, bergerak tetap GLB. Contoh: penumpang tersentak ke belakang saat bus tiba-tiba jalan.",
"Hukum II: Jumlah F=m x a. Contoh: dorong mobil mogok sendirian berat, bareng-bareng enteng.",
"Hukum III: F aksi = -F reaksi, beda benda. Contoh: roket sembur gas ke bawah, roket ke atas.",
"Aplikasi: Sabuk pengaman & airbag (Hukum I), Roket (Hukum III), Tarik tambang (Hukum II).",
"Contoh: m=2 kg, F=10 N = a=5 m/s kuadrat. Massa 2x = percepatan setengah."
])
+B("Bab 4: Usaha, Energi & Daya — Komplit",[
"Usaha: Gaya yang menyebabkan perpindahan. Kalau benda ga pindah = W=0. Dorong tembok tapi ga geser = W=0 walau capek!",
"Rumus: W=F x s x cos sudut. Sudut 0 = W=F x s. Sudut 90 = W=0. Bawa tas jalan datar = usaha gaya angkat=0.",
"Energi: Kemampuan untuk usaha. Satuan Joule. Bentuk: kinetik, potensial, panas, listrik, kimia.",
"EK: EK=1/2 m v kuadrat. Kecepatan naik 2x = EK naik 4x! Mobil 100 km/jam remnya lebih jauh dari 50 km/jam.",
"EP: EP=m g h. Makin tinggi, EP makin gede. Contoh: air bendungan, buah di pohon.",
"EM: EM=EK+EP. Tanpa gesekan, EM TETAP. Ayunan: di atas EP gede EK kecil, di bawah sebaliknya.",
"Daya: P=W/t=F x v. Satuan Watt. 1 HP=746 Watt.",
"Efisiensi: (Energi keluar / Energi masuk) x 100 persen. Ga ada mesin 100 persen karena ada panas terbuang.",
"Hubungan: W=perubahan EK = EK akhir - EK awal."
])
+B("Bab 5: Momentum & Impuls — Komplit",[
"Momentum: p=m x v. Vektor. Makin gede massa & kecepatan, makin susah diberhentikan.",
"Impuls: I=F x delta t = delta p. Gaya besar sebentar = gaya kecil lama, efeknya bisa sama.",
"Kekekalan: Tanpa gaya luar, momentum total sebelum = sesudah. p1+p2 = p1 aksen+p2 aksen.",
"Lenting Sempurna (e=1): Momentum kekal + EK kekal. Contoh ideal: bola bilyar.",
"Lenting Sebagian (0<e<1): Momentum kekal, EK berkurang (jadi panas/bunyi). Bola basket dipantulkan, pantulannya makin pendek.",
"Tidak Lenting (e=0): Setelah tumbukan nempel jadi 1, bergerak bareng. Contoh: peluru nempel di balok. m1v1+m2v2=(m1+m2)v aksen.",
"Aplikasi: Airbag & helm: perlama delta t = F kecil = cedera berkurang. Roket: sembur gas ke bawah, roket ke atas.",
"Contoh: Bola 0,5 kg, v=4 = p=2. Gaya 10 N selama 0,2 detik = I=2 Ns."
])
+B("Bab 6: Fluida — Komplit",[
"Fluida: Zat yang bisa mengalir: cair & gas.",
"Tekanan: P=F/A. Satuan Pascal (Pa). Makin kecil luas, makin gede tekanan. Pisau tajam gampang motong.",
"Hidrostatis: Ph=rho x g x h. Rho air=1000. Makin dalam, tekanan makin gede. Telinga sakit saat nyelam dalam.",
"Atmosfer: Kurang lebih 1 atm = 76 cmHg = 101.325 Pa. Makin tinggi, tekanan makin kecil. Di gunung, air mendidih kurang dari 100C.",
"Pascal: Tekanan ke fluida tertutup diteruskan SAMA BESAR. F1/A1=F2/A2. Dongkrak hidrolik: gaya kecil bisa angkat mobil!",
"Archimedes: Fa=rho x g x Vcelup. Kapal besi bisa ngapung karena volumenya gede. Balon udara.",
"Tenggelam/Melayang/Mengapung: Tenggelam: rho benda lebih besar dari rho fluida. Melayang: sama. Mengapung: lebih kecil.",
"Debit: Q=V/t=A x v. Satuan m3/s.",
"Bernoulli: Makin cepat fluida, makin kecil tekanannya. Sayap pesawat: udara atas lebih cepat = tekanan kecil = terangkat.",
"TRIK: Dongkrak = Pascal. Kapal = Archimedes. Kedalaman = Ph=rho g h."
])},
kimia:{t:"🧪 BUPENA Kimia",c:"8 Bab • Komplit",w:"#ff5722",isi:
B("Bab 1: Struktur Atom — Komplit",[
"Dalton: Atom seperti bola pejal tidak bisa dibagi. Kelemahan: ternyata ada elektron, proton, neutron.",
"Thomson: Roti kismis: bola positif + elektron tersebar. Temukan elektron lewat tabung sinar katoda.",
"Rutherford: Inti kecil positif, elektron mengorbit jauh. Percobaan hamburan alfa ke emas: sebagian besar tembus, sedikit mental = atom sebagian besar ruang kosong.",
"Bohr: Elektron di kulit tertentu, energinya tetap. Cocok untuk hidrogen, gagal untuk atom besar.",
"Kuantum: Elektron tidak bisa dipastikan posisinya, hanya kemungkinan (orbital). s (bola), p (balon 8), d, f.",
"Partikel: Proton +1, massa 1, di inti. Neutron 0, massa 1, di inti. Elektron -1, massa hampir 0, di kulit. Atom netral: proton=elektron.",
"Nomor Atom & Massa: Z=proton. A=proton+neutron. Contoh: C-12: proton 6, neutron 6.",
"Isotop / Isobar / Isoton: Isotop: Proton SAMA, massa BEDA (C-12 & C-14). Isobar: Massa SAMA, atom BEDA (Ar-40 & Ca-40). Isoton: Neutron SAMA (C-13 & N-14).",
"TRIK: Isotop=p sama, Isobar=A sama, Isoton=n sama."
])
+B("Bab 2: Sistem Periodik — Komplit",[
"Golongan: Kolom vertikal (1-18). Segolongan: valensi SAMA = sifat mirip. IA (alkali): Li, Na, K - valensi 1, sangat reaktif, lunak, disimpan di minyak.",
"Periode: Baris horizontal (1-7). Seperiode: jumlah kulit SAMA. Periode 3: Na, Mg, Al, Si, P, S, Cl, Ar - semua 3 kulit.",
"Logam: Kiri + tengah bawah. Mengkilap, penghantar panas/listrik, mudah ditempa, lepas elektron (jadi +).",
"Nonlogam: Kanan atas. Tidak mengkilap, isolator, tangkap elektron (jadi -).",
"Gas Mulia: He, Ne, Ar, Kr, Xe, Rn. Kulit penuh (8, kecuali He 2) = sangat stabil, susah bereaksi.",
"Halogen: F, Cl, Br, I. Valensi 7, sangat reaktif, suka tangkap 1 elektron. Cl untuk kaporit, F untuk pasta gigi.",
"Jari-jari: Kiri ke Kanan MENGECIL. Atas ke Bawah MEMBESAR. Terbesar: Fr, Terkecil: He.",
"Energi Ionisasi: Energi untuk lepas elektron. Kiri ke Kanan NAIK. Atas ke Bawah TURUN. Terbesar: He, Terkecil: Cs.",
"Keelektronegatifan: Kemampuan tarik elektron. Kiri ke Kanan NAIK. Atas ke Bawah TURUN. Terbesar: Fluor (4,0).",
"TRIK: Paling reaktif logam = kiri bawah (Cs). Paling reaktif nonlogam = kanan atas (F)."
])
+B("Bab 3: Ikatan Kimia — Komplit",[
"Ion: Serah terima elektron. Logam (+) + Nonlogam (-) = tarik-menarik. Contoh: NaCl, MgO. Ciri: titik leleh tinggi, keras, lelehan/larutan hantar listrik.",
"Kovalen: Berbagi elektron. Nonlogam + Nonlogam. Contoh: H2O, CO2, CH4. Ciri: titik leleh rendah, tidak hantar listrik.",
"Tunggal / Rangkap: Tunggal: 1 pasang (H-H). Rangkap 2: 2 pasang (O=O). Rangkap 3: 3 pasang (N3). Makin banyak rangkap, makin kuat & pendek.",
"Koordinasi: 1 atom sumbang 2 elektron. Contoh: NH4+, H3O+.",
"Logam: Elektron jadi lautan elektron bebas. Makanya logam hantar listrik & bisa ditempa.",
"Hidrogen: H yang terikat F/O/N tertarik ke F/O/N molekul lain. Bikin air titik didih tinggi, es mengapung, DNA nempel. Contoh: H2O, HF.",
"Bentuk Molekul: 2 pasang: linear (CO2). 3: trigonal planar (BF3). 4: tetrahedral (CH4). 3 ikatan+1 bebas: piramida (NH3). 2+2 bebas: bengkok (H2O).",
"Polar: Polar: ada kutub +/-, contoh H2O (bengkok). Nonpolar: simetris, contoh CO2, CH4. Like dissolves like: minyak (nonpolar) ga larut di air (polar).",
"TRIK: Logam+Nonlogam=Ion. Nonlogam+Nonlogam=Kovalen. Logam+Logam=Logam."
])
+B("Bab 4: Elektrolit — Komplit",[
"Elektrolit: Larutan yang hantar listrik karena ada ion bebas. Ciri: lampu menyala, ada gelembung.",
"Kuat: Terionisasi SEMPURNA (100 persen). Lampu terang. Contoh: HCl, H2SO4, NaOH, NaCl, KCl.",
"Lemah: Terionisasi SEBAGIAN. Lampu redup. Contoh: CH3COOH (cuka), NH4OH, H2CO3.",
"Non: Tidak terionisasi, ga ada ion. Lampu mati. Contoh: gula, urea, alkohol, glukosa.",
"Derajat Ionisasi: alfa = yang terionisasi / awal. Kuat alfa=1. Lemah 0<alfa<1. Non alfa=0.",
"Aplikasi: Aki pakai H2SO4. Infus pakai NaCl. Tubuh butuh Na+, K+, Ca2+ untuk saraf & otot.",
"TRIK: Terang=Kuat. Redup=Lemah. Mati=Non. Gula & urea selalu Non. HCl & NaCl selalu Kuat. Cuka selalu Lemah."
])
+B("Bab 5: Redoks — Komplit",[
"Biloks: Aturan: Unsur bebas=0. O=-2 (kecuali peroksida -1). H=+1 (kecuali hidrida -1). IA=+1, IIA=+2, Al=+3. Jumlah biloks senyawa netral=0, ion=muatannya.",
"Oksidasi: Naik biloks, lepas elektron. Contoh: Fe = Fe2+ + 2e- (0 ke +2).",
"Reduksi: Turun biloks, tangkap elektron. Contoh: Cu2+ + 2e- = Cu (+2 ke 0).",
"Oksidator: Menyebabkan oksidasi, dirinya TEREDUKSI. Contoh: KMnO4, K2Cr2O7, O2. Biloksnya turun.",
"Reduktor: Menyebabkan reduksi, dirinya TEROKSIDASI. Contoh: C, H2, CO, Fe. Biloksnya naik.",
"Autoredoks: 1 zat jadi oksidator sekaligus reduktor. Contoh: Cl2 + H2O = HCl + HClO. Cl2 (0) jadi -1 dan +1.",
"Dalam Kehidupan: Karat besi, Pembakaran, Fotosintesis, Respirasi, Baterai/Aki, Pemurnian logam.",
"TRIK: Oksidasi=Naik. Reduksi=Turun. Oksidator=dirinya turun. Reduktor=dirinya naik."
])
+B("Bab 6: Stoikiometri — Komplit",[
"Mol: 1 mol = 6,02 x 10 pangkat 23 partikel (Avogadro).",
"Rumus: mol = massa / Mr. Partikel = mol x 6,02 x 10 pangkat 23. Volume STP (0C, 1 atm) = mol x 22,4 L. RTP = mol x 24,4 L.",
"Molaritas: M = mol / Volume (L). Pengenceran: M1 x V1 = M2 x V2.",
"Pereaksi Pembatas: Yang habis duluan, menentukan produk. Bagi mol masing-masing dengan koefisien, yang paling kecil itu pembatas.",
"Kadar: Persen massa = (massa zat / massa campuran) x 100 persen.",
"Rumus Empiris & Molekul: Empiris = perbandingan paling sederhana. Molekul = kelipatan empiris. Contoh: Empiris CH2O, Mr 180 = Molekul C6H12O6.",
"Contoh: 10g CaCO3 (Mr=100) = mol 0,1. CO2 yang dihasilkan 0,1 mol = 2,24 L di STP."
])
+B("Bab 7: Termokimia — Komplit",[
"Termokimia: Panas dalam reaksi. Sistem = yang diteliti. Lingkungan = sekitarnya.",
"Eksoterm: Melepas panas, lingkungan jadi panas. Delta H NEGATIF (-). Contoh: pembakaran, respirasi, kapur+air. Wadah terasa panas.",
"Endoterm: Menyerap panas, lingkungan jadi dingin. Delta H POSITIF (+). Contoh: es mencair, fotosintesis, cold pack. Wadah terasa dingin.",
"Entalpi: Delta H = H produk - H reaktan.",
"Kalorimeter: Alat ukur kalor. q = m x c x Delta T. c air=4,18 J/gC.",
"Hukum Hess: Delta H total tidak tergantung jalannya, hanya awal & akhir. Delta H total = jumlah Delta H tahap.",
"Rumus Delta H: Delta H = Jumlah Delta Hf produk - Jumlah Delta Hf reaktan (kalikan koefisien!).",
"Delta H dari Energi Ikatan: Delta H = Jumlah energi yang diputus (reaktan) - Jumlah energi yang dibentuk (produk).",
"TRIK: Eksoterm = Keluar panas, Delta H (-). Endoterm = Masuk panas, Delta H (+)."
])
+B("Bab 8: Laju & Kesetimbangan — Komplit",[
"Laju: Kecepatan berkurangnya pereaksi / bertambahnya produk. v = -Delta[reaktan]/Delta t = +Delta[produk]/Delta t.",
"Konsentrasi: Makin pekat, tumbukan makin sering = laju makin cepat. Paku di HCl pekat lebih cepat habis.",
"Suhu: Naik 10C = laju naik 2x. Karena energi kinetik naik. Makanan di kulkas awet.",
"Luas Permukaan: Makin halus, luas makin gede = laju makin cepat. Serbuk kayu lebih cepat terbakar dari gelondongan.",
"Katalis: Mempercepat TANPA ikut bereaksi. Cara: turunkan energi aktivasi. Contoh: enzim katalase, ragi.",
"Teori Tumbukan: Reaksi terjadi kalau tumbukan dengan energi lebih besar dari aktivasi dan arah tepat.",
"Kesetimbangan: Laju maju = mundur, konsentrasi tidak berubah (tapi reaksi tetap jalan, dinamis). Hanya reaksi bolak-balik.",
"Kc: Kc = [produk] pangkat koef / [reaktan] pangkat koef. Kc besar = produk banyak (ke kanan).",
"Le Chatelier: Jika diganggu, sistem bergeser melawan gangguan. Tambah reaktan = ke kanan. Naik suhu = ke endoterm. Naik tekanan = ke mol gas lebih kecil.",
"TRIK: Suhu naik 30C (3x10) = laju 2 pangkat 3 = 8x. Jangan salah pangkat!"
])},
matematika:{t:"🔢 BUPENA Matematika",c:"6 Bab • Komplit",w:"#f5a623",isi:
B("Bab 1: Fungsi — Komplit",[
"Fungsi: Relasi yang memasangkan SETIAP domain ke TEPAT 1 kodomain. Contoh: f(x)=2x+1 adalah fungsi.",
"Jenis: Injektif (satu-satu), Surjektif (onto, semua kodomain kebagian), Bijektif (keduanya = punya invers).",
"Komposisi: (f o g)(x)=f(g(x)). Kerjakan DALAM dulu (g), baru luar (f). TIDAK komutatif: f o g tidak sama dengan g o f.",
"Contoh: f(x)=2x+1, g(x)=x kuadrat. (f o g)=2x kuadrat+1. (g o f)=(2x+1) kuadrat=4x kuadrat+4x+1. Beda!",
"Invers: Kebalikan. Syarat: bijektif. Cara: y=f(x) = ubah jadi x=... (dalam y) = ganti x dengan y.",
"Rumus Cepat: Jika f(x)=(ax+b)/(cx+d), maka f invers(x)=(-dx+b)/(cx-a).",
"Invers Komposisi: (f o g) invers = g invers o f invers (dibalik!). Grafik f dan f invers simetris terhadap y=x.",
"TRIK: Soal (f o g)(2): cari g(2) dulu, baru masukin ke f. Lebih cepat!"
])
+B("Bab 2: Lingkaran — Komplit",[
"Pusat (0,0): x kuadrat+y kuadrat=r kuadrat. Contoh: x kuadrat+y kuadrat=25 = pusat (0,0), r=5.",
"Pusat (a,b): (x-a) kuadrat+(y-b) kuadrat=r kuadrat. Contoh: (x-2) kuadrat+(y+3) kuadrat=16 = pusat (2,-3), r=4. Hati-hati tanda!",
"Umum: x kuadrat+y kuadrat+Ax+By+C=0. Pusat=(-A/2,-B/2). r=akar((A/2) kuadrat+(B/2) kuadrat-C).",
"Kedudukan Titik: Substitusi titik, bandingkan dengan r kuadrat. Kurang dari r kuadrat di dalam, sama dengan r kuadrat di lingkaran, lebih dari r kuadrat di luar.",
"Kedudukan Garis: Hitung jarak pusat ke garis (d). d<r memotong 2 titik, d=r menyinggung, d>r tidak memotong.",
"Garis Singgung: Lewat titik di lingkaran: xx1+yy1=r kuadrat (pusat 0,0). Dengan gradien m: y=mx plus minus r akar(m kuadrat+1). Dari luar: ada 2 garis singgung.",
"Contoh: Pusat (3,4), r=5, titik (6,8) = jarak=5=r = di lingkaran."
])
+B("Bab 3: Statistika — Komplit",[
"Mean: Jumlah x / n. Data kelompok: Jumlah(f.x)/Jumlah f. Gabungan: (n1.x1+n2.x2)/(n1+n2).",
"Median: Urutkan dulu! n ganjil: data ke-(n+1)/2. n genap: rata-rata 2 tengah. Kelompok: Me=Tb+p x ((n/2-F)/f).",
"Modus: PALING SERING muncul. Kelompok: Mo=Tb+p x (d1/(d1+d2)). Bisa lebih dari 1 (bimodal).",
"Kuartil: Q1=25 persen, Q2=median=50 persen, Q3=75 persen. Desil=bagi 10, Persentil=bagi 100.",
"Jangkauan: R=terbesar-terkecil. Hamparan H=Q3-Q1. Simpangan Kuartil Qd=1/2(Q3-Q1).",
"Varians: Varians s kuadrat=Jumlah(x-mean) kuadrat/n. Simpangan baku s=akar varians. Makin kecil s, data makin seragam.",
"Histogram & Ogive: Histogram=diagram batang data kelompok. Ogive=grafik frekuensi kumulatif. Median bisa dari ogive.",
"Interpretasi: Mean sensitif terhadap outlier. Median lebih tahan. Kalau ada nilai 100 dan yang lain 5, mean gede, median tetap 5.",
"TRIK: Selalu urutkan dulu! Banyak salah median karena ga diurutkan."
])
+B("Bab 4: Peluang — Komplit",[
"Ruang Sampel: Semua hasil yang mungkin. Dadu: n(S)=6. 2 koin: n(S)=4.",
"Peluang: P(A)=n(A)/n(S). Nilai 0-1. P=0 mustahil, P=1 pasti. Contoh: dadu mata 6 = 1/6.",
"Komplemen: P(A aksen)=1-P(A). Contoh: bukan mata 6 = 5/6. Sering dipakai untuk soal paling sedikit 1.",
"Frekuensi Harapan: Fh=P(A) x n. Dadu 120x, harapan mata 6 = 1/6 x 120 = 20x.",
"Gabungan - Lepas: P(A gabung B)=P(A)+P(B). Contoh: dadu 1 atau 2 = 2/6.",
"Gabungan - Tidak Lepas: P(A gabung B)=P(A)+P(B)-P(A irisan B). Contoh: kartu As atau merah: 4/52+26/52-2/52=28/52.",
"Irisan - Bebas: P(A irisan B)=P(A) x P(B). Contoh: 2 dadu mata 6 dan 6 = 1/36.",
"Bersyarat: P(A|B)=P(A irisan B)/P(B). Dadu diketahui genap, peluang mata 6 = 1/3.",
"Permutasi vs Kombinasi: Permutasi=urutan penting (juara 1,2,3). Kombinasi=urutan tidak penting (pilih tim). Kata urutan/jabatan = Permutasi. Pilih/tim = Kombinasi.",
"Contoh: Kotak 3 merah, 2 putih. Ambil 2 sekaligus, peluang keduanya merah = C(3,2)/C(5,2)=3/10."
])
+B("Bab 5: Polinomial — Komplit",[
"Polinomial: a_n x^n + ... + a0. n=derajat. Contoh: 2x pangkat 3+3x kuadrat-5x+1, derajat 3.",
"Nilai: P(k)=substitusi x=k. Bisa pakai substitusi langsung atau Horner (lebih cepat).",
"Teorema Sisa: Jika P(x) dibagi (x-k), sisa=P(k). Jika dibagi (ax-b), sisa=P(b/a). Jika dibagi (x-a)(x-b), sisa=px+q.",
"Teorema Faktor: Jika P(k)=0, maka (x-k) adalah FAKTOR. Sebaliknya, jika (x-k) faktor, maka P(k)=0.",
"Cari Akar: Coba faktor dari konstanta / koefisien utama. Contoh: P(x)=x kuadrat-5x+6, coba x=2 = 0 = (x-2) faktor. Bagi, dapat (x-3) = akar 2 dan 3.",
"Jumlah & Hasil Kali Akar: ax kuadrat+bx+c=0: x1+x2=-b/a, x1.x2=c/a. Kubik: x1+x2+x3=-b/a, x1x2+x1x3+x2x3=c/a, x1x2x3=-d/a.",
"Horner: Tulis koefisien, bawa turun, kali, tambah. Baris terakhir=sisa. Sangat cepat untuk ujian.",
"Contoh: P(x)=x pangkat 3-2x kuadrat+3x-4 dibagi (x-2): sisa=P(2)=2."
])
+B("Bab 6: Matriks — Komplit",[
"Matriks: Susunan bilangan dalam baris & kolom. Ordo=baris x kolom. Elemen a_ij=baris i kolom j.",
"Jenis: Persegi, Diagonal, Identitas (I, diagonal 1), Nol, Transpos (tukar baris-kolom), Simetris (A=A transpos), Singular (det=0, ga punya invers).",
"Penjumlahan: Ordo HARUS sama, jumlahkan seletak.",
"Perkalian: Baris x Kolom. Syarat: kolom kiri = baris kanan. Hasil: baris kiri x kolom kanan. TIDAK komutatif: A x B tidak sama dengan B x A.",
"Determinan 2x2: [[a,b],[c,d]] = det=a.d-b.c.",
"Determinan 3x3: Pakai Sarrus (tambah 2 kolom, diagonal kanan - kiri) atau ekspansi kofaktor.",
"Invers 2x2: A invers=1/det x [[d,-b],[-c,a]]. Syarat: det tidak sama dengan 0.",
"Sifat Invers: A x A invers=I. (A x B) invers=B invers x A invers (dibalik!).",
"Persamaan: A x X=B = X=A invers x B. X x A=B = X=B x A invers. Jangan kebalik!",
"Contoh: A=[[2,1],[3,4]], det=5, A invers=1/5 [[4,-1],[-3,2]]."
])},