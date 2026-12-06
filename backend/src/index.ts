import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import adminAuthRouter from './routes/adminAuth';
import adminMerekRouter from './routes/adminMerek';
import adminModelRouter from './routes/adminModel';
import adminPenggunaRouter from './routes/adminPengguna';
import adminKodeMILRouter from './routes/adminKodeMIL';
import adminGejalaRouter from './routes/adminGejala';
import adminKerusakanRouter from './routes/adminKerusakan';
import adminKomponenRouter from './routes/adminKomponen';
import adminSolusiRouter from './routes/adminSolusi';
import adminBasisAturanRouter from './routes/adminBasisAturan';
import adminRiwayatRouter from './routes/adminRiwayat';
import adminLaporanRouter from './routes/adminLaporan';
import adminDashboardRouter from './routes/adminDashboard';
import publikRouter from './routes/publik';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Di Vercel services mode, frontend dan backend satu domain — tidak ada CORS issue.
// Di lokal, Vite proxy yang handle CORS, jadi origin localhost diizinkan.
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map(s => s.trim());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true); // curl, Postman, same-origin
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return cb(null, true);
    // Di production Vercel, internal routing tidak kirim Origin header
    if (process.env.NODE_ENV === 'production') return cb(null, true);
    cb(new Error('CORS: origin tidak diizinkan'));
  },
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rute publik (merek, model, diagnosis)
app.use('/api', publikRouter);

// Autentikasi admin
app.use('/api/admin', adminAuthRouter);

// Dashboard admin statistik
app.use('/api/admin/dashboard', adminDashboardRouter);

// CRUD admin — Data Master
app.use('/api/admin/merek', adminMerekRouter);
app.use('/api/admin/model', adminModelRouter);
app.use('/api/admin/pengguna', adminPenggunaRouter);

// CRUD admin — Data Teknis
app.use('/api/admin/kode-mil', adminKodeMILRouter);
app.use('/api/admin/gejala', adminGejalaRouter);
app.use('/api/admin/kerusakan', adminKerusakanRouter);
app.use('/api/admin/komponen', adminKomponenRouter);
app.use('/api/admin/solusi', adminSolusiRouter);
app.use('/api/admin/basis-aturan', adminBasisAturanRouter);
app.use('/api/admin/riwayat', adminRiwayatRouter);
app.use('/api/admin/laporan', adminLaporanRouter);

// Hanya listen jika dijalankan langsung (lokal dev), bukan di Vercel services
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

export default app;
