import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Helper upsert KodeMIL (compound unique nullable)
async function upsertKodeMIL(data: {
  kode: string; deskripsi: string; merekId: number; modelId: number | null; aktif: boolean;
}) {
  const existing = await prisma.kodeMIL.findFirst({
    where: { kode: data.kode, merekId: data.merekId, modelId: data.modelId },
  });
  if (existing) return prisma.kodeMIL.update({ where: { id: existing.id }, data });
  return prisma.kodeMIL.create({ data });
}

async function main() {
  console.log('Memulai seed data...');

  // ═══════════════════════════════════════════════════════
  // MEREK
  // ═══════════════════════════════════════════════════════
  const honda = await prisma.merek.upsert({
    where: { nama: 'Honda' }, update: {}, create: { nama: 'Honda', aktif: true },
  });
  const yamaha = await prisma.merek.upsert({
    where: { nama: 'Yamaha' }, update: {}, create: { nama: 'Yamaha', aktif: true },
  });
  console.log(`Merek: Honda (id=${honda.id}), Yamaha (id=${yamaha.id})`);

  // ═══════════════════════════════════════════════════════
  // MODEL HONDA
  // ═══════════════════════════════════════════════════════
  const modelHonda = await Promise.all([
    // Bebek
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Supra X 125 PGM-FI', merekId: honda.id } }, update: {}, create: { nama: 'Supra X 125 PGM-FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Revo FI', merekId: honda.id } }, update: {}, create: { nama: 'Revo FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Blade 125 FI', merekId: honda.id } }, update: {}, create: { nama: 'Blade 125 FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Supra GTR 150', merekId: honda.id } }, update: {}, create: { nama: 'Supra GTR 150', merekId: honda.id, aktif: true } }),
    // Matic
    prisma.model.upsert({ where: { nama_merekId: { nama: 'BeAT FI', merekId: honda.id } }, update: {}, create: { nama: 'BeAT FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Vario 110 FI', merekId: honda.id } }, update: {}, create: { nama: 'Vario 110 FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Vario 125', merekId: honda.id } }, update: {}, create: { nama: 'Vario 125', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Vario 160', merekId: honda.id } }, update: {}, create: { nama: 'Vario 160', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Scoopy FI', merekId: honda.id } }, update: {}, create: { nama: 'Scoopy FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Spacy FI', merekId: honda.id } }, update: {}, create: { nama: 'Spacy FI', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'PCX 150', merekId: honda.id } }, update: {}, create: { nama: 'PCX 150', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'PCX 160', merekId: honda.id } }, update: {}, create: { nama: 'PCX 160', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'ADV 150', merekId: honda.id } }, update: {}, create: { nama: 'ADV 150', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'ADV 160', merekId: honda.id } }, update: {}, create: { nama: 'ADV 160', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'SH150i', merekId: honda.id } }, update: {}, create: { nama: 'SH150i', merekId: honda.id, aktif: true } }),
    // Sport
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CB150R StreetFire', merekId: honda.id } }, update: {}, create: { nama: 'CB150R StreetFire', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CBR150R', merekId: honda.id } }, update: {}, create: { nama: 'CBR150R', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CBR250R', merekId: honda.id } }, update: {}, create: { nama: 'CBR250R', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Sonic 150R', merekId: honda.id } }, update: {}, create: { nama: 'Sonic 150R', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Verza 150', merekId: honda.id } }, update: {}, create: { nama: 'Verza 150', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CB150X', merekId: honda.id } }, update: {}, create: { nama: 'CB150X', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CRF150L', merekId: honda.id } }, update: {}, create: { nama: 'CRF150L', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CRF250 Rally', merekId: honda.id } }, update: {}, create: { nama: 'CRF250 Rally', merekId: honda.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'CB500X', merekId: honda.id } }, update: {}, create: { nama: 'CB500X', merekId: honda.id, aktif: true } }),
  ]);

  // ═══════════════════════════════════════════════════════
  // MODEL YAMAHA
  // ═══════════════════════════════════════════════════════
  const modelYamaha = await Promise.all([
    // Bebek
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Jupiter Z1', merekId: yamaha.id } }, update: {}, create: { nama: 'Jupiter Z1', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Vega Force', merekId: yamaha.id } }, update: {}, create: { nama: 'Vega Force', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'MX King 150', merekId: yamaha.id } }, update: {}, create: { nama: 'MX King 150', merekId: yamaha.id, aktif: true } }),
    // Matic
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Mio J', merekId: yamaha.id } }, update: {}, create: { nama: 'Mio J', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Mio GT', merekId: yamaha.id } }, update: {}, create: { nama: 'Mio GT', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Mio M3', merekId: yamaha.id } }, update: {}, create: { nama: 'Mio M3', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Mio S', merekId: yamaha.id } }, update: {}, create: { nama: 'Mio S', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Soul GT FI', merekId: yamaha.id } }, update: {}, create: { nama: 'Soul GT FI', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Fino FI', merekId: yamaha.id } }, update: {}, create: { nama: 'Fino FI', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'X-Ride FI', merekId: yamaha.id } }, update: {}, create: { nama: 'X-Ride FI', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Gear 125', merekId: yamaha.id } }, update: {}, create: { nama: 'Gear 125', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Fazzio 125', merekId: yamaha.id } }, update: {}, create: { nama: 'Fazzio 125', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Grand Filano', merekId: yamaha.id } }, update: {}, create: { nama: 'Grand Filano', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'FreeGo', merekId: yamaha.id } }, update: {}, create: { nama: 'FreeGo', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Lexi 125', merekId: yamaha.id } }, update: {}, create: { nama: 'Lexi 125', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'NMAX 155', merekId: yamaha.id } }, update: {}, create: { nama: 'NMAX 155', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'NMAX 155 Turbo', merekId: yamaha.id } }, update: {}, create: { nama: 'NMAX 155 Turbo', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Aerox 155', merekId: yamaha.id } }, update: {}, create: { nama: 'Aerox 155', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'XMAX 250', merekId: yamaha.id } }, update: {}, create: { nama: 'XMAX 250', merekId: yamaha.id, aktif: true } }),
    // Sport
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Vixion', merekId: yamaha.id } }, update: {}, create: { nama: 'Vixion', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'New Vixion', merekId: yamaha.id } }, update: {}, create: { nama: 'New Vixion', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'Byson FI', merekId: yamaha.id } }, update: {}, create: { nama: 'Byson FI', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'R15', merekId: yamaha.id } }, update: {}, create: { nama: 'R15', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'MT-15', merekId: yamaha.id } }, update: {}, create: { nama: 'MT-15', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'MT-25', merekId: yamaha.id } }, update: {}, create: { nama: 'MT-25', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'WR155R', merekId: yamaha.id } }, update: {}, create: { nama: 'WR155R', merekId: yamaha.id, aktif: true } }),
    prisma.model.upsert({ where: { nama_merekId: { nama: 'XSR 155', merekId: yamaha.id } }, update: {}, create: { nama: 'XSR 155', merekId: yamaha.id, aktif: true } }),
  ]);

  console.log(`Model Honda: ${modelHonda.length}, Yamaha: ${modelYamaha.length}`);

  // ═══════════════════════════════════════════════════════
  // KODE MIL HONDA (dari gambar Kode Kedipan MIL Honda)
  // ═══════════════════════════════════════════════════════
  const milHonda = await Promise.all([
    upsertKodeMIL({ kode: '1',  deskripsi: 'Sensor MAP (Manifold Absolute Pressure) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '7',  deskripsi: 'Sensor EOT (Engine Oil Temperature) / ECT (Engine Coolant Temperature) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '8',  deskripsi: 'Sensor TP (Throttle Position) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '9',  deskripsi: 'Sensor IAT (Intake Air Temperature) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '11', deskripsi: 'Sensor VS (Vehicle Speed) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '12', deskripsi: 'Injektor bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '21', deskripsi: 'Sensor Oksigen (O2) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '29', deskripsi: 'Rangkaian IACV (Intake Air Control Valve) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '33', deskripsi: 'ECM (Engine Control Module) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '52', deskripsi: 'Sensor CKP (Crankshaft Position) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '54', deskripsi: 'Sensor BAS (Bank Angle Sensor) bermasalah', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '67', deskripsi: 'Front Wheel Speed Sensor bermasalah (PCX 160)', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '86', deskripsi: 'Speedometer bermasalah (PCX 160)', merekId: honda.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '91', deskripsi: 'Coil Ignition primary circuit malfunction (PCX 150, ADV 150, PCX 160)', merekId: honda.id, modelId: null, aktif: true }),
  ]);

  // ═══════════════════════════════════════════════════════
  // KODE MIL YAMAHA (dari gambar Daftar Arti Kode Kerusakan)
  // ═══════════════════════════════════════════════════════
  const milYamaha = await Promise.all([
    upsertKodeMIL({ kode: '00',       deskripsi: 'Bateray sangat lemah - Drop/aki rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '11',       deskripsi: 'Sensor Posisi Silinder - Cek sensor position of cylinder', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '12',       deskripsi: 'Sensor CKP - Kerusakan pada sinyal CKP/fulser', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '13',       deskripsi: 'Sensor Tekanan Udara (IAPS) - Kerusakan/konslet pada sensor tekanan udara masuk', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '14',       deskripsi: 'Sensor Tekanan Udara (IAPS) - Sensor tekanan udara tersumbat/kotor/lepas', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '15',       deskripsi: 'Sensor TPS/Gas - Terlepas/hubsingkat', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '16',       deskripsi: 'Sensor TPS/Gas - Sensor TPS macet', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '19',       deskripsi: 'Saklar standard samping - Lepas/putus/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '21',       deskripsi: 'Sensor coolant/air radiator - Sensor lepas/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '22',       deskripsi: 'Sensor Temp udara masuk (IATS) - Sinyal dari IATS tidak normal', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '20/23',    deskripsi: 'Sensor tekanan udara luar/atmosfir bermasalah', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '24',       deskripsi: 'O2 Sensor - O2 sensor putus/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '25',       deskripsi: 'CYL#2 IAPS - Putus, konslet dan atau rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '26',       deskripsi: 'CYL#2 IAPS - HOSE SYSTEM MALFUNCTION (Tidak pada R25)', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '28',       deskripsi: 'Sensor TEMP Mesin - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '30',       deskripsi: 'LAS (sensor kemiringan) - Motor terjatuh/roboh', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '33',       deskripsi: 'Sistem pengapian (coil) #1 - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '34',       deskripsi: 'Sistem pengapian (coil) #2 - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '35',       deskripsi: 'Sistem pengapian (coil) #3 - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '36',       deskripsi: 'Sistem pengapian (coil) #4 - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '37',       deskripsi: 'Sistem ISC - Putus/lepas/konslet/macet dan speed sensor lepas', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '39',       deskripsi: 'Injektor - Injektor konslet/putus/rusak (bukan tersumbat)', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '40',       deskripsi: 'Secondary injektor - Pada menu D40+d43', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '41',       deskripsi: 'LAS (sensor kemiringan) - Putus/lepas/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '42',       deskripsi: 'Speed sensor - Kabel speedo lepas/putus/sensor rusak dll', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '43',       deskripsi: 'TEG Sistem Bahan Bakar - TEG pada FULE PIMP dan injektor tidak normal', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '44',       deskripsi: 'Penulisan EEPROM - Pembacaan dan penulisan EEPROM bermasalah', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '45',       deskripsi: 'Miss voltage cadangan - Teg ke ECU tidak sesuai', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '46',       deskripsi: 'System power supply - Aki, kiprok, spul lemah/konslet/putus', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '50',       deskripsi: 'Memori ECU - ECU rusak/tidak dapat menulis/membaca program internal memori', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '59',       deskripsi: 'TPS terputus/konslet - Hanya untuk menu D14 & D15', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '60',       deskripsi: 'YCCT (Yamaha Chip Controlled Throttle) - Kerusakan/masalah pada system YCCT (TYPE M1)', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '61',       deskripsi: 'ISC tidak berfungsi - Lepas/konslet/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '66',       deskripsi: 'Steering damper - Kegagalan sistem steering damper', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '70',       deskripsi: 'Putaran langsam tidak berfungsi baik - Putaran mesin menurun setelah 20 engine beroperasi', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '79',       deskripsi: 'Put IDLE terlalu tinggi - Terlalu banyak udara masuk', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '82',       deskripsi: 'KERUSAKAN CKP Ke2 - Pulser ke 2 untuk stop start sistem pada ISS dengan dinamo starter', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '81',       deskripsi: 'Grip warmer - Grip warmer terjadi masalah sambungan/konslet/putus', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '83',       deskripsi: 'Thum warmer - Thumb warmer: terdeteksi konslet/putus', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '84',       deskripsi: 'Solenoid VVA - Lepas/konslet/rusaknya penggerak VVA', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '85',       deskripsi: 'Sensor tekanan oli - Konslet/putus/rusak', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: '96',       deskripsi: 'Bateray - Aki sangat lemah', merekId: yamaha.id, modelId: null, aktif: true }),
    upsertKodeMIL({ kode: 'ERR-4',    deskripsi: 'ECU tak berfungsi - Tidak bisa menerima perintah diagnostic tool', merekId: yamaha.id, modelId: null, aktif: true }),
  ]);

  console.log(`Kode MIL Honda: ${milHonda.length}, Yamaha: ${milYamaha.length}`);

  // ═══════════════════════════════════════════════════════
  // GEJALA
  // ═══════════════════════════════════════════════════════
  const [
    gejalaLampuMIL, gejalaIdleTidakStabil, gejalaBorosBBM,
    gejalaPerformaTurun, gejalaSulitHidup, gejalaOT,
    gejalaMotorMati, gejalaAkiLemah, gejalaMesinKasar,
    gejalaSpeedoTidakAkurat, gejalaMotorTerjatuh,
  ] = await Promise.all([
    prisma.gejala.upsert({ where: { nama: 'Lampu MIL menyala' }, update: {}, create: { nama: 'Lampu MIL menyala', deskripsi: 'Lampu indikator kerusakan pada panel instrumen menyala' } }),
    prisma.gejala.upsert({ where: { nama: 'Putaran idle tidak stabil' }, update: {}, create: { nama: 'Putaran idle tidak stabil', deskripsi: 'RPM mesin naik-turun tidak teratur saat idle' } }),
    prisma.gejala.upsert({ where: { nama: 'Konsumsi bahan bakar boros' }, update: {}, create: { nama: 'Konsumsi bahan bakar boros', deskripsi: 'Pemakaian bahan bakar melebihi kondisi normal' } }),
    prisma.gejala.upsert({ where: { nama: 'Performa mesin menurun' }, update: {}, create: { nama: 'Performa mesin menurun', deskripsi: 'Akselerasi terasa berat atau tenaga mesin berkurang' } }),
    prisma.gejala.upsert({ where: { nama: 'Mesin sulit dinyalakan' }, update: {}, create: { nama: 'Mesin sulit dinyalakan', deskripsi: 'Motor perlu beberapa kali percobaan sebelum mesin menyala' } }),
    prisma.gejala.upsert({ where: { nama: 'Suhu mesin tidak terbaca normal' }, update: {}, create: { nama: 'Suhu mesin tidak terbaca normal', deskripsi: 'Indikator suhu mesin menunjukkan nilai tidak wajar' } }),
    prisma.gejala.upsert({ where: { nama: 'Motor tiba-tiba mati' }, update: {}, create: { nama: 'Motor tiba-tiba mati', deskripsi: 'Mesin mati mendadak saat berkendara atau idle' } }),
    prisma.gejala.upsert({ where: { nama: 'Aki/baterai lemah' }, update: {}, create: { nama: 'Aki/baterai lemah', deskripsi: 'Tegangan aki drop, motor susah distarter listrik' } }),
    prisma.gejala.upsert({ where: { nama: 'Suara mesin kasar/knocking' }, update: {}, create: { nama: 'Suara mesin kasar/knocking', deskripsi: 'Terdengar suara tidak normal dari mesin' } }),
    prisma.gejala.upsert({ where: { nama: 'Speedometer tidak akurat' }, update: {}, create: { nama: 'Speedometer tidak akurat', deskripsi: 'Pembacaan kecepatan tidak sesuai atau speedometer mati' } }),
    prisma.gejala.upsert({ where: { nama: 'Motor terjatuh / miring berlebihan' }, update: {}, create: { nama: 'Motor terjatuh / miring berlebihan', deskripsi: 'Motor roboh atau melewati batas sudut kemiringan sensor' } }),
  ]);

  console.log('Gejala dibuat');

  // ═══════════════════════════════════════════════════════
  // KERUSAKAN
  // ═══════════════════════════════════════════════════════
  const [
    kSensorMAP_H, kSensorEOT_H, kSensorTP_H, kSensorIAT_H, kSensorVS_H,
    kInjektor_H, kSensorO2_H, kIACV_H, kECM_H, kSensorCKP_H,
    kSensorBAS_H, kIgnitionCoil_H,
    kAki_Y, kSensorCKP_Y, kSensorIAPS_Y, kSensorTPS_Y, kSaklar_Y,
    kSensorCoolant_Y, kSensorIATS_Y, kSensorO2_Y, kSensorTempMesin_Y,
    kLAS_Y, kIgnitionCoil_Y, kISC_Y, kInjektor_Y, kSpeedSensor_Y,
    kFuelSystem_Y, kEEPROM_Y, kPowerSupply_Y, kMemoriECU_Y,
    kYCCT_Y, kSteeringDamper_Y, kIdleLangsam_Y, kVVA_Y, kSensorOli_Y,
  ] = await Promise.all([
    // Honda
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor MAP Honda' }, update: {}, create: { nama: 'Kerusakan Sensor MAP Honda', deskripsi: 'Sensor MAP pada Honda tidak berfungsi normal' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor EOT/ECT Honda' }, update: {}, create: { nama: 'Kerusakan Sensor EOT/ECT Honda', deskripsi: 'Sensor suhu oli/pendingin mesin Honda bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor TP Honda' }, update: {}, create: { nama: 'Kerusakan Sensor TP Honda', deskripsi: 'Sensor posisi throttle Honda rusak atau koneksi longgar' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor IAT Honda' }, update: {}, create: { nama: 'Kerusakan Sensor IAT Honda', deskripsi: 'Sensor suhu udara masuk Honda tidak berfungsi' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor VS Honda' }, update: {}, create: { nama: 'Kerusakan Sensor VS Honda', deskripsi: 'Sensor kecepatan kendaraan Honda bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Injektor Honda' }, update: {}, create: { nama: 'Kerusakan Injektor Honda', deskripsi: 'Injektor bahan bakar Honda tersumbat atau rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor O2 Honda' }, update: {}, create: { nama: 'Kerusakan Sensor O2 Honda', deskripsi: 'Sensor oksigen Honda tidak berfungsi' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan IACV Honda' }, update: {}, create: { nama: 'Kerusakan IACV Honda', deskripsi: 'Intake Air Control Valve Honda bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan ECM Honda' }, update: {}, create: { nama: 'Kerusakan ECM Honda', deskripsi: 'Engine Control Module Honda rusak atau error' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor CKP Honda' }, update: {}, create: { nama: 'Kerusakan Sensor CKP Honda', deskripsi: 'Sensor posisi crankshaft Honda bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor BAS Honda' }, update: {}, create: { nama: 'Kerusakan Sensor BAS Honda', deskripsi: 'Bank Angle Sensor Honda bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Ignition Coil Honda' }, update: {}, create: { nama: 'Kerusakan Ignition Coil Honda', deskripsi: 'Coil pengapian Honda bermasalah (PCX 150/160, ADV 150)' } }),
    // Yamaha
    prisma.kerusakan.upsert({ where: { nama: 'Aki/Baterai Lemah Yamaha' }, update: {}, create: { nama: 'Aki/Baterai Lemah Yamaha', deskripsi: 'Tegangan aki Yamaha sangat drop atau rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor CKP Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor CKP Yamaha', deskripsi: 'Sinyal CKP/fulser Yamaha bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor IAPS Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor IAPS Yamaha', deskripsi: 'Sensor tekanan udara masuk Yamaha konslet/tersumbat' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor TPS Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor TPS Yamaha', deskripsi: 'Sensor posisi gas Yamaha terlepas/hubsingkat/macet' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Saklar Standar Samping Yamaha' }, update: {}, create: { nama: 'Kerusakan Saklar Standar Samping Yamaha', deskripsi: 'Saklar standar samping Yamaha lepas/putus/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor Coolant Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor Coolant Yamaha', deskripsi: 'Sensor air radiator/coolant Yamaha lepas atau rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor IATS Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor IATS Yamaha', deskripsi: 'Sinyal sensor suhu udara masuk Yamaha tidak normal' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor O2 Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor O2 Yamaha', deskripsi: 'Sensor oksigen Yamaha putus atau rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor Suhu Mesin Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor Suhu Mesin Yamaha', deskripsi: 'Sensor TEMP mesin Yamaha lepas/konslet/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'LAS (Sensor Kemiringan) Yamaha Aktif' }, update: {}, create: { nama: 'LAS (Sensor Kemiringan) Yamaha Aktif', deskripsi: 'Motor terjatuh/roboh atau sensor kemiringan lepas/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sistem Pengapian Yamaha' }, update: {}, create: { nama: 'Kerusakan Sistem Pengapian Yamaha', deskripsi: 'Coil pengapian Yamaha lepas/konslet/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan ISC Yamaha' }, update: {}, create: { nama: 'Kerusakan ISC Yamaha', deskripsi: 'Idle Speed Control Yamaha tidak berfungsi' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Injektor Yamaha' }, update: {}, create: { nama: 'Kerusakan Injektor Yamaha', deskripsi: 'Injektor Yamaha konslet/putus/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Speed Sensor Yamaha' }, update: {}, create: { nama: 'Kerusakan Speed Sensor Yamaha', deskripsi: 'Kabel/sensor kecepatan Yamaha lepas/putus/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sistem Bahan Bakar Yamaha' }, update: {}, create: { nama: 'Kerusakan Sistem Bahan Bakar Yamaha', deskripsi: 'Fuel pump dan injektor Yamaha tidak normal' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan EEPROM ECU Yamaha' }, update: {}, create: { nama: 'Kerusakan EEPROM ECU Yamaha', deskripsi: 'Penulisan/pembacaan EEPROM ECU Yamaha bermasalah' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Power Supply ECU Yamaha' }, update: {}, create: { nama: 'Kerusakan Power Supply ECU Yamaha', deskripsi: 'Aki/kiprok/spul Yamaha lemah/konslet/putus' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Memori ECU Yamaha' }, update: {}, create: { nama: 'Kerusakan Memori ECU Yamaha', deskripsi: 'ECU Yamaha rusak/tidak dapat membaca program internal' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan YCCT Yamaha' }, update: {}, create: { nama: 'Kerusakan YCCT Yamaha', deskripsi: 'Yamaha Chip Controlled Throttle bermasalah (TYPE M1)' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Steering Damper Yamaha' }, update: {}, create: { nama: 'Kerusakan Steering Damper Yamaha', deskripsi: 'Sistem steering damper Yamaha gagal berfungsi' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Idle Langsam Tidak Normal Yamaha' }, update: {}, create: { nama: 'Idle Langsam Tidak Normal Yamaha', deskripsi: 'Putaran mesin Yamaha menurun setelah beberapa saat beroperasi' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Solenoid VVA Yamaha' }, update: {}, create: { nama: 'Kerusakan Solenoid VVA Yamaha', deskripsi: 'Penggerak VVA Yamaha lepas/konslet/rusak' } }),
    prisma.kerusakan.upsert({ where: { nama: 'Kerusakan Sensor Tekanan Oli Yamaha' }, update: {}, create: { nama: 'Kerusakan Sensor Tekanan Oli Yamaha', deskripsi: 'Sensor tekanan oli Yamaha konslet/putus/rusak' } }),
  ]);

  console.log('Kerusakan dibuat');

  // ═══════════════════════════════════════════════════════
  // KOMPONEN
  // ═══════════════════════════════════════════════════════
  const [
    kmpMAP, kmpEOT, kmpTPS, kmpIAT, kmpVS,
    kmpInjektor, kmpO2, kmpIACV, kmpECM, kmpCKP,
    kmpBAS, kmpCoil, kmpAki, kmpKiprok, kmpFuelPump,
    kmpISC, kmpLAS, kmpSpeedSensor, kmpKabel, kmpVVA, kmpOliSensor,
  ] = await Promise.all([
    prisma.komponen.upsert({ where: { nama: 'Sensor MAP (Manifold Absolute Pressure)' }, update: {}, create: { nama: 'Sensor MAP (Manifold Absolute Pressure)', deskripsi: 'Sensor tekanan udara di intake manifold' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor EOT/ECT (Suhu Oli/Pendingin)' }, update: {}, create: { nama: 'Sensor EOT/ECT (Suhu Oli/Pendingin)', deskripsi: 'Sensor suhu oli mesin atau cairan pendingin' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor TPS (Throttle Position Sensor)' }, update: {}, create: { nama: 'Sensor TPS (Throttle Position Sensor)', deskripsi: 'Sensor posisi bukaan throttle/gas' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor IAT (Intake Air Temperature)' }, update: {}, create: { nama: 'Sensor IAT (Intake Air Temperature)', deskripsi: 'Sensor suhu udara masuk intake' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor VS (Vehicle Speed Sensor)' }, update: {}, create: { nama: 'Sensor VS (Vehicle Speed Sensor)', deskripsi: 'Sensor kecepatan kendaraan' } }),
    prisma.komponen.upsert({ where: { nama: 'Injektor (Fuel Injector)' }, update: {}, create: { nama: 'Injektor (Fuel Injector)', deskripsi: 'Komponen injeksi bahan bakar ke ruang bakar' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor O2 (Sensor Oksigen)' }, update: {}, create: { nama: 'Sensor O2 (Sensor Oksigen)', deskripsi: 'Sensor oksigen pada knalpot untuk feedback ECU' } }),
    prisma.komponen.upsert({ where: { nama: 'IACV/ISC (Idle Air Control Valve)' }, update: {}, create: { nama: 'IACV/ISC (Idle Air Control Valve)', deskripsi: 'Katup kontrol udara idle' } }),
    prisma.komponen.upsert({ where: { nama: 'ECM/ECU (Engine Control Module)' }, update: {}, create: { nama: 'ECM/ECU (Engine Control Module)', deskripsi: 'Unit kontrol elektronik mesin' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor CKP (Crankshaft Position Sensor)' }, update: {}, create: { nama: 'Sensor CKP (Crankshaft Position Sensor)', deskripsi: 'Sensor posisi poros engkol / pulser' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor BAS (Bank Angle Sensor)' }, update: {}, create: { nama: 'Sensor BAS (Bank Angle Sensor)', deskripsi: 'Sensor sudut kemiringan motor' } }),
    prisma.komponen.upsert({ where: { nama: 'Coil Pengapian (Ignition Coil)' }, update: {}, create: { nama: 'Coil Pengapian (Ignition Coil)', deskripsi: 'Komponen pengapian busi' } }),
    prisma.komponen.upsert({ where: { nama: 'Aki/Baterai' }, update: {}, create: { nama: 'Aki/Baterai', deskripsi: 'Sumber daya listrik utama motor' } }),
    prisma.komponen.upsert({ where: { nama: 'Kiprok/Regulator Rectifier' }, update: {}, create: { nama: 'Kiprok/Regulator Rectifier', deskripsi: 'Komponen pengatur tegangan pengisian aki' } }),
    prisma.komponen.upsert({ where: { nama: 'Fuel Pump (Pompa Bahan Bakar)' }, update: {}, create: { nama: 'Fuel Pump (Pompa Bahan Bakar)', deskripsi: 'Pompa yang mengalirkan bensin dari tangki ke injektor' } }),
    prisma.komponen.upsert({ where: { nama: 'ISC (Idle Speed Control)' }, update: {}, create: { nama: 'ISC (Idle Speed Control)', deskripsi: 'Komponen pengatur kecepatan idle otomatis' } }),
    prisma.komponen.upsert({ where: { nama: 'LAS (Lean Angle Sensor)' }, update: {}, create: { nama: 'LAS (Lean Angle Sensor)', deskripsi: 'Sensor kemiringan untuk proteksi saat motor jatuh' } }),
    prisma.komponen.upsert({ where: { nama: 'Speed Sensor/Speedo' }, update: {}, create: { nama: 'Speed Sensor/Speedo', deskripsi: 'Sensor kecepatan dan kabel speedometer' } }),
    prisma.komponen.upsert({ where: { nama: 'Kabel dan Konektor Sensor' }, update: {}, create: { nama: 'Kabel dan Konektor Sensor', deskripsi: 'Jaringan kabel dan konektor penghubung sensor ke ECU' } }),
    prisma.komponen.upsert({ where: { nama: 'Solenoid VVA (Variable Valve Actuation)' }, update: {}, create: { nama: 'Solenoid VVA (Variable Valve Actuation)', deskripsi: 'Komponen penggerak sistem VVA Yamaha' } }),
    prisma.komponen.upsert({ where: { nama: 'Sensor Tekanan Oli' }, update: {}, create: { nama: 'Sensor Tekanan Oli', deskripsi: 'Sensor yang memantau tekanan oli mesin' } }),
  ]);

  console.log('Komponen dibuat');

  // ═══════════════════════════════════════════════════════
  // SOLUSI
  // ═══════════════════════════════════════════════════════
  const solusi = await Promise.all([
    prisma.solusi.upsert({ where: { id: 1 }, update: {}, create: { langkah: 'Periksa koneksi kabel dan konektor sensor, pastikan tidak longgar, berkarat, atau terputus', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 2 }, update: {}, create: { langkah: 'Bersihkan terminal konektor dengan contact cleaner, pastikan tidak ada korosi', urutan: 2 } }),
    prisma.solusi.upsert({ where: { id: 3 }, update: {}, create: { langkah: 'Ganti sensor dengan yang baru sesuai spesifikasi pabrik jika pembersihan tidak membantu', urutan: 3 } }),
    prisma.solusi.upsert({ where: { id: 4 }, update: {}, create: { langkah: 'Lakukan kalibrasi ulang sensor menggunakan alat diagnostik resmi (HDS Honda / FIDT Yamaha)', urutan: 2 } }),
    prisma.solusi.upsert({ where: { id: 5 }, update: {}, create: { langkah: 'Bersihkan injektor menggunakan cairan pembersih injektor atau mesin ultrasonic cleaner', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 6 }, update: {}, create: { langkah: 'Ganti injektor baru jika sudah dibersihkan namun masih bermasalah', urutan: 2 } }),
    prisma.solusi.upsert({ where: { id: 7 }, update: {}, create: { langkah: 'Hapus kode DTC setelah perbaikan menggunakan alat diagnostik dan pastikan lampu MIL mati', urutan: 4 } }),
    prisma.solusi.upsert({ where: { id: 8 }, update: {}, create: { langkah: 'Periksa tegangan aki menggunakan multimeter, pastikan minimal 12.4V. Charge atau ganti aki jika perlu', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 9 }, update: {}, create: { langkah: 'Periksa kondisi kiprok/regulator, ganti jika tegangan pengisian tidak normal (13.5-14.5V)', urutan: 2 } }),
    prisma.solusi.upsert({ where: { id: 10 }, update: {}, create: { langkah: 'Tegakkan motor dan reset kode MIL. Periksa sensor LAS jika motor tidak terjatuh', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 11 }, update: {}, create: { langkah: 'Periksa kondisi fisik coil dan celah busi, ganti coil/busi jika sudah aus atau rusak', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 12 }, update: {}, create: { langkah: 'Periksa tekanan bahan bakar dari fuel pump, bersihkan atau ganti fuel pump jika bermasalah', urutan: 1 } }),
    prisma.solusi.upsert({ where: { id: 13 }, update: {}, create: { langkah: 'Bawa ke bengkel resmi untuk pengecekan dan pemrograman ulang ECU/ECM jika diperlukan', urutan: 3 } }),
    prisma.solusi.upsert({ where: { id: 14 }, update: {}, create: { langkah: 'Periksa dan setel ulang celah klep sesuai spesifikasi jika putaran idle tidak normal', urutan: 2 } }),
    prisma.solusi.upsert({ where: { id: 15 }, update: {}, create: { langkah: 'Periksa kondisi solenoid VVA dan wiring-nya, ganti jika terbukti rusak', urutan: 1 } }),
  ]);

  console.log('Solusi dibuat');

  // ═══════════════════════════════════════════════════════
  // RELASI KERUSAKAN ↔ KOMPONEN
  // ═══════════════════════════════════════════════════════
  const relasiKK = [
    // Honda
    { kId: kSensorMAP_H.id, cId: kmpMAP.id }, { kId: kSensorMAP_H.id, cId: kmpKabel.id },
    { kId: kSensorEOT_H.id, cId: kmpEOT.id }, { kId: kSensorEOT_H.id, cId: kmpKabel.id },
    { kId: kSensorTP_H.id, cId: kmpTPS.id },  { kId: kSensorTP_H.id, cId: kmpKabel.id },
    { kId: kSensorIAT_H.id, cId: kmpIAT.id }, { kId: kSensorIAT_H.id, cId: kmpKabel.id },
    { kId: kSensorVS_H.id, cId: kmpVS.id },   { kId: kSensorVS_H.id, cId: kmpSpeedSensor.id },
    { kId: kInjektor_H.id, cId: kmpInjektor.id }, { kId: kInjektor_H.id, cId: kmpFuelPump.id },
    { kId: kSensorO2_H.id, cId: kmpO2.id },   { kId: kSensorO2_H.id, cId: kmpKabel.id },
    { kId: kIACV_H.id, cId: kmpIACV.id },
    { kId: kECM_H.id, cId: kmpECM.id },
    { kId: kSensorCKP_H.id, cId: kmpCKP.id }, { kId: kSensorCKP_H.id, cId: kmpKabel.id },
    { kId: kSensorBAS_H.id, cId: kmpBAS.id },
    { kId: kIgnitionCoil_H.id, cId: kmpCoil.id },
    // Yamaha
    { kId: kAki_Y.id, cId: kmpAki.id },       { kId: kAki_Y.id, cId: kmpKiprok.id },
    { kId: kSensorCKP_Y.id, cId: kmpCKP.id }, { kId: kSensorCKP_Y.id, cId: kmpKabel.id },
    { kId: kSensorIAPS_Y.id, cId: kmpMAP.id },{ kId: kSensorIAPS_Y.id, cId: kmpKabel.id },
    { kId: kSensorTPS_Y.id, cId: kmpTPS.id }, { kId: kSensorTPS_Y.id, cId: kmpKabel.id },
    { kId: kSaklar_Y.id, cId: kmpKabel.id },
    { kId: kSensorCoolant_Y.id, cId: kmpEOT.id },
    { kId: kSensorIATS_Y.id, cId: kmpIAT.id },
    { kId: kSensorO2_Y.id, cId: kmpO2.id },
    { kId: kSensorTempMesin_Y.id, cId: kmpEOT.id },
    { kId: kLAS_Y.id, cId: kmpLAS.id },
    { kId: kIgnitionCoil_Y.id, cId: kmpCoil.id }, { kId: kIgnitionCoil_Y.id, cId: kmpKabel.id },
    { kId: kISC_Y.id, cId: kmpISC.id },
    { kId: kInjektor_Y.id, cId: kmpInjektor.id }, { kId: kInjektor_Y.id, cId: kmpFuelPump.id },
    { kId: kSpeedSensor_Y.id, cId: kmpSpeedSensor.id },
    { kId: kFuelSystem_Y.id, cId: kmpFuelPump.id }, { kId: kFuelSystem_Y.id, cId: kmpInjektor.id },
    { kId: kEEPROM_Y.id, cId: kmpECM.id },
    { kId: kPowerSupply_Y.id, cId: kmpAki.id }, { kId: kPowerSupply_Y.id, cId: kmpKiprok.id },
    { kId: kMemoriECU_Y.id, cId: kmpECM.id },
    { kId: kYCCT_Y.id, cId: kmpTPS.id }, { kId: kYCCT_Y.id, cId: kmpECM.id },
    { kId: kIdleLangsam_Y.id, cId: kmpISC.id },
    { kId: kVVA_Y.id, cId: kmpVVA.id },
    { kId: kSensorOli_Y.id, cId: kmpOliSensor.id },
  ];

  for (const r of relasiKK) {
    await prisma.kerusakanKomponen.upsert({
      where: { kerusakanId_komponenId: { kerusakanId: r.kId, komponenId: r.cId } },
      update: {}, create: { kerusakanId: r.kId, komponenId: r.cId },
    });
  }

  // ═══════════════════════════════════════════════════════
  // RELASI KERUSAKAN ↔ SOLUSI
  // ═══════════════════════════════════════════════════════
  const s = solusi; // alias
  const relasiKS = [
    // Honda
    { kId: kSensorMAP_H.id, sId: s[0].id }, { kId: kSensorMAP_H.id, sId: s[2].id }, { kId: kSensorMAP_H.id, sId: s[6].id },
    { kId: kSensorEOT_H.id, sId: s[0].id }, { kId: kSensorEOT_H.id, sId: s[2].id }, { kId: kSensorEOT_H.id, sId: s[6].id },
    { kId: kSensorTP_H.id, sId: s[0].id },  { kId: kSensorTP_H.id, sId: s[3].id },  { kId: kSensorTP_H.id, sId: s[2].id },
    { kId: kSensorIAT_H.id, sId: s[0].id }, { kId: kSensorIAT_H.id, sId: s[2].id },
    { kId: kSensorVS_H.id, sId: s[0].id },  { kId: kSensorVS_H.id, sId: s[2].id },
    { kId: kInjektor_H.id, sId: s[4].id },  { kId: kInjektor_H.id, sId: s[5].id },  { kId: kInjektor_H.id, sId: s[6].id },
    { kId: kSensorO2_H.id, sId: s[0].id },  { kId: kSensorO2_H.id, sId: s[2].id },
    { kId: kIACV_H.id, sId: s[0].id },      { kId: kIACV_H.id, sId: s[1].id },      { kId: kIACV_H.id, sId: s[2].id },
    { kId: kECM_H.id, sId: s[12].id },
    { kId: kSensorCKP_H.id, sId: s[0].id }, { kId: kSensorCKP_H.id, sId: s[2].id },
    { kId: kSensorBAS_H.id, sId: s[9].id }, { kId: kSensorBAS_H.id, sId: s[2].id },
    { kId: kIgnitionCoil_H.id, sId: s[10].id }, { kId: kIgnitionCoil_H.id, sId: s[2].id },
    // Yamaha
    { kId: kAki_Y.id, sId: s[7].id },       { kId: kAki_Y.id, sId: s[8].id },
    { kId: kSensorCKP_Y.id, sId: s[0].id }, { kId: kSensorCKP_Y.id, sId: s[2].id },
    { kId: kSensorIAPS_Y.id, sId: s[0].id },{ kId: kSensorIAPS_Y.id, sId: s[1].id }, { kId: kSensorIAPS_Y.id, sId: s[2].id },
    { kId: kSensorTPS_Y.id, sId: s[0].id }, { kId: kSensorTPS_Y.id, sId: s[3].id },  { kId: kSensorTPS_Y.id, sId: s[2].id },
    { kId: kSaklar_Y.id, sId: s[0].id },    { kId: kSaklar_Y.id, sId: s[2].id },
    { kId: kSensorCoolant_Y.id, sId: s[0].id }, { kId: kSensorCoolant_Y.id, sId: s[2].id },
    { kId: kSensorIATS_Y.id, sId: s[0].id },{ kId: kSensorIATS_Y.id, sId: s[2].id },
    { kId: kSensorO2_Y.id, sId: s[0].id },  { kId: kSensorO2_Y.id, sId: s[2].id },
    { kId: kSensorTempMesin_Y.id, sId: s[0].id }, { kId: kSensorTempMesin_Y.id, sId: s[2].id },
    { kId: kLAS_Y.id, sId: s[9].id },       { kId: kLAS_Y.id, sId: s[2].id },
    { kId: kIgnitionCoil_Y.id, sId: s[10].id }, { kId: kIgnitionCoil_Y.id, sId: s[2].id },
    { kId: kISC_Y.id, sId: s[0].id },       { kId: kISC_Y.id, sId: s[1].id },
    { kId: kInjektor_Y.id, sId: s[4].id },  { kId: kInjektor_Y.id, sId: s[5].id },
    { kId: kSpeedSensor_Y.id, sId: s[0].id }, { kId: kSpeedSensor_Y.id, sId: s[2].id },
    { kId: kFuelSystem_Y.id, sId: s[11].id }, { kId: kFuelSystem_Y.id, sId: s[4].id },
    { kId: kEEPROM_Y.id, sId: s[12].id },
    { kId: kPowerSupply_Y.id, sId: s[7].id }, { kId: kPowerSupply_Y.id, sId: s[8].id },
    { kId: kMemoriECU_Y.id, sId: s[12].id },
    { kId: kYCCT_Y.id, sId: s[12].id },
    { kId: kIdleLangsam_Y.id, sId: s[13].id }, { kId: kIdleLangsam_Y.id, sId: s[0].id },
    { kId: kVVA_Y.id, sId: s[14].id },      { kId: kVVA_Y.id, sId: s[2].id },
    { kId: kSensorOli_Y.id, sId: s[0].id }, { kId: kSensorOli_Y.id, sId: s[2].id },
  ];

  for (const r of relasiKS) {
    await prisma.kerusakanSolusi.upsert({
      where: { kerusakanId_solusiId: { kerusakanId: r.kId, solusiId: r.sId } },
      update: {}, create: { kerusakanId: r.kId, solusiId: r.sId },
    });
  }

  console.log('Relasi Kerusakan-Komponen dan Kerusakan-Solusi dibuat');

  // ═══════════════════════════════════════════════════════
  // BASIS ATURAN (Forward Chaining)
  // IF Kode MIL + Gejala THEN Kerusakan
  // ═══════════════════════════════════════════════════════
  // Buat map kode → KodeMIL untuk kemudahan akses
  const hMap: Record<string, typeof milHonda[0]> = {};
  for (const m of milHonda) hMap[m.kode] = m;
  const yMap: Record<string, typeof milYamaha[0]> = {};
  for (const m of milYamaha) yMap[m.kode] = m;

  const aturan: Array<{ kodeMILId: number; gejalaid: number; kerusakanId: number; bobot: number }> = [
    // ── HONDA ──
    { kodeMILId: hMap['1'].id,  gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorMAP_H.id,  bobot: 1.0 },
    { kodeMILId: hMap['1'].id,  gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kSensorMAP_H.id,  bobot: 0.9 },
    { kodeMILId: hMap['1'].id,  gejalaid: gejalaPerformaTurun.id,    kerusakanId: kSensorMAP_H.id,  bobot: 0.8 },

    { kodeMILId: hMap['7'].id,  gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorEOT_H.id,  bobot: 1.0 },
    { kodeMILId: hMap['7'].id,  gejalaid: gejalaOT.id,               kerusakanId: kSensorEOT_H.id,  bobot: 1.0 },

    { kodeMILId: hMap['8'].id,  gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorTP_H.id,   bobot: 1.0 },
    { kodeMILId: hMap['8'].id,  gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kSensorTP_H.id,   bobot: 0.9 },
    { kodeMILId: hMap['8'].id,  gejalaid: gejalaPerformaTurun.id,    kerusakanId: kSensorTP_H.id,   bobot: 0.8 },

    { kodeMILId: hMap['9'].id,  gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorIAT_H.id,  bobot: 1.0 },
    { kodeMILId: hMap['9'].id,  gejalaid: gejalaBorosBBM.id,         kerusakanId: kSensorIAT_H.id,  bobot: 0.8 },

    { kodeMILId: hMap['11'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorVS_H.id,   bobot: 1.0 },
    { kodeMILId: hMap['11'].id, gejalaid: gejalaSpeedoTidakAkurat.id,kerusakanId: kSensorVS_H.id,   bobot: 0.9 },

    { kodeMILId: hMap['12'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kInjektor_H.id,   bobot: 1.0 },
    { kodeMILId: hMap['12'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kInjektor_H.id,   bobot: 0.9 },
    { kodeMILId: hMap['12'].id, gejalaid: gejalaBorosBBM.id,         kerusakanId: kInjektor_H.id,   bobot: 0.8 },

    { kodeMILId: hMap['21'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorO2_H.id,   bobot: 1.0 },
    { kodeMILId: hMap['21'].id, gejalaid: gejalaBorosBBM.id,         kerusakanId: kSensorO2_H.id,   bobot: 0.8 },

    { kodeMILId: hMap['29'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kIACV_H.id,       bobot: 1.0 },
    { kodeMILId: hMap['29'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kIACV_H.id,       bobot: 1.0 },

    { kodeMILId: hMap['33'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kECM_H.id,        bobot: 1.0 },
    { kodeMILId: hMap['33'].id, gejalaid: gejalaMotorMati.id,        kerusakanId: kECM_H.id,        bobot: 0.9 },

    { kodeMILId: hMap['52'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorCKP_H.id,  bobot: 1.0 },
    { kodeMILId: hMap['52'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kSensorCKP_H.id,  bobot: 0.9 },

    { kodeMILId: hMap['54'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorBAS_H.id,  bobot: 1.0 },
    { kodeMILId: hMap['54'].id, gejalaid: gejalaMotorTerjatuh.id,    kerusakanId: kSensorBAS_H.id,  bobot: 1.0 },

    { kodeMILId: hMap['91'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kIgnitionCoil_H.id, bobot: 1.0 },
    { kodeMILId: hMap['91'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kIgnitionCoil_H.id, bobot: 0.9 },

    // ── YAMAHA ──
    { kodeMILId: yMap['00'].id, gejalaid: gejalaAkiLemah.id,         kerusakanId: kAki_Y.id,        bobot: 1.0 },
    { kodeMILId: yMap['00'].id, gejalaid: gejalaMotorMati.id,        kerusakanId: kAki_Y.id,        bobot: 0.9 },
    { kodeMILId: yMap['96'].id, gejalaid: gejalaAkiLemah.id,         kerusakanId: kAki_Y.id,        bobot: 1.0 },

    { kodeMILId: yMap['12'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorCKP_Y.id,  bobot: 1.0 },
    { kodeMILId: yMap['12'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kSensorCKP_Y.id,  bobot: 0.9 },

    { kodeMILId: yMap['13'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorIAPS_Y.id, bobot: 1.0 },
    { kodeMILId: yMap['13'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kSensorIAPS_Y.id, bobot: 0.9 },
    { kodeMILId: yMap['14'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorIAPS_Y.id, bobot: 1.0 },

    { kodeMILId: yMap['15'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorTPS_Y.id,  bobot: 1.0 },
    { kodeMILId: yMap['15'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kSensorTPS_Y.id,  bobot: 0.9 },
    { kodeMILId: yMap['16'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorTPS_Y.id,  bobot: 1.0 },
    { kodeMILId: yMap['16'].id, gejalaid: gejalaPerformaTurun.id,    kerusakanId: kSensorTPS_Y.id,  bobot: 0.9 },

    { kodeMILId: yMap['19'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSaklar_Y.id,     bobot: 1.0 },
    { kodeMILId: yMap['19'].id, gejalaid: gejalaMotorMati.id,        kerusakanId: kSaklar_Y.id,     bobot: 0.9 },

    { kodeMILId: yMap['21'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorCoolant_Y.id, bobot: 1.0 },
    { kodeMILId: yMap['22'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorIATS_Y.id, bobot: 1.0 },

    { kodeMILId: yMap['24'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorO2_Y.id,   bobot: 1.0 },
    { kodeMILId: yMap['24'].id, gejalaid: gejalaBorosBBM.id,         kerusakanId: kSensorO2_Y.id,   bobot: 0.8 },

    { kodeMILId: yMap['28'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorTempMesin_Y.id, bobot: 1.0 },
    { kodeMILId: yMap['28'].id, gejalaid: gejalaOT.id,               kerusakanId: kSensorTempMesin_Y.id, bobot: 1.0 },

    { kodeMILId: yMap['30'].id, gejalaid: gejalaMotorTerjatuh.id,    kerusakanId: kLAS_Y.id,        bobot: 1.0 },
    { kodeMILId: yMap['30'].id, gejalaid: gejalaMotorMati.id,        kerusakanId: kLAS_Y.id,        bobot: 0.9 },
    { kodeMILId: yMap['41'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kLAS_Y.id,        bobot: 1.0 },

    { kodeMILId: yMap['33'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kIgnitionCoil_Y.id, bobot: 1.0 },
    { kodeMILId: yMap['33'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kIgnitionCoil_Y.id, bobot: 0.9 },

    { kodeMILId: yMap['37'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kISC_Y.id,        bobot: 1.0 },
    { kodeMILId: yMap['61'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kISC_Y.id,        bobot: 1.0 },

    { kodeMILId: yMap['39'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kInjektor_Y.id,   bobot: 1.0 },
    { kodeMILId: yMap['39'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kInjektor_Y.id,   bobot: 0.9 },
    { kodeMILId: yMap['39'].id, gejalaid: gejalaBorosBBM.id,         kerusakanId: kInjektor_Y.id,   bobot: 0.8 },

    { kodeMILId: yMap['42'].id, gejalaid: gejalaSpeedoTidakAkurat.id,kerusakanId: kSpeedSensor_Y.id,bobot: 1.0 },

    { kodeMILId: yMap['43'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kFuelSystem_Y.id, bobot: 1.0 },
    { kodeMILId: yMap['43'].id, gejalaid: gejalaSulitHidup.id,       kerusakanId: kFuelSystem_Y.id, bobot: 0.9 },

    { kodeMILId: yMap['44'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kEEPROM_Y.id,     bobot: 1.0 },
    { kodeMILId: yMap['50'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kMemoriECU_Y.id,  bobot: 1.0 },
    { kodeMILId: yMap['50'].id, gejalaid: gejalaMotorMati.id,        kerusakanId: kMemoriECU_Y.id,  bobot: 0.9 },

    { kodeMILId: yMap['46'].id, gejalaid: gejalaAkiLemah.id,         kerusakanId: kPowerSupply_Y.id,bobot: 1.0 },
    { kodeMILId: yMap['46'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kPowerSupply_Y.id,bobot: 0.9 },

    { kodeMILId: yMap['60'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kYCCT_Y.id,       bobot: 1.0 },
    { kodeMILId: yMap['66'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSteeringDamper_Y.id, bobot: 1.0 },

    { kodeMILId: yMap['70'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kIdleLangsam_Y.id,bobot: 1.0 },
    { kodeMILId: yMap['79'].id, gejalaid: gejalaIdleTidakStabil.id,  kerusakanId: kIdleLangsam_Y.id,bobot: 0.9 },

    { kodeMILId: yMap['84'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kVVA_Y.id,        bobot: 1.0 },
    { kodeMILId: yMap['84'].id, gejalaid: gejalaPerformaTurun.id,    kerusakanId: kVVA_Y.id,        bobot: 0.9 },

    { kodeMILId: yMap['85'].id, gejalaid: gejalaLampuMIL.id,         kerusakanId: kSensorOli_Y.id,  bobot: 1.0 },
    { kodeMILId: yMap['85'].id, gejalaid: gejalaMesinKasar.id,       kerusakanId: kSensorOli_Y.id,  bobot: 0.9 },
  ];

  for (let i = 0; i < aturan.length; i++) {
    const a = aturan[i];
    await prisma.basisAturan.upsert({
      where: { id: i + 1 },
      update: { kodeMILId: a.kodeMILId, gejalaid: a.gejalaid, kerusakanId: a.kerusakanId, bobot: a.bobot, aktif: true },
      create: { id: i + 1, kodeMILId: a.kodeMILId, gejalaid: a.gejalaid, kerusakanId: a.kerusakanId, bobot: a.bobot, aktif: true },
    });
  }

  console.log(`Basis aturan dibuat: ${aturan.length} aturan`);
}

// ── Seed Admin ──────────────────────────────────────────────
async function seedAdmin() {
  const passwordHash = await bcrypt.hash('Admin@Farhan2024!', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@farhanmotor.com' },
    update: {},
    create: { email: 'admin@farhanmotor.com', passwordHash, nama: 'Administrator Farhan Motor' },
  });
  console.log('Akun admin: admin@farhanmotor.com');
}

main()
  .then(() => seedAdmin())
  .then(() => { console.log('Seed selesai.'); return prisma.$disconnect(); })
  .catch(async (e) => { console.error('Seed gagal:', e); await prisma.$disconnect(); process.exit(1); });
