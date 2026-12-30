-- جداول أكاديمية آية وحديث — Supabase (Postgres)
-- نفّذ هذا الملف في SQL Editor داخل مشروع Supabase

-- الاستفسارات (تبدأ من نموذج الموقع)
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  telegram text,
  email text,
  country text,
  currency text,
  age_group text,
  need text,
  level text,
  goal text,
  preferred_time text,
  timezone text,
  guardian_name text,
  consent boolean not null default false,
  source text,
  status text not null default 'جديد',
  created_at timestamptz not null default now()
);

-- المعلمون
create table if not exists teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bio text,
  ijaza_verified boolean not null default false,
  rate_per_hour numeric,
  status text not null default 'نشط',
  created_at timestamptz not null default now()
);

-- الطلاب (ينشأ بعد الاشتراك)
create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete set null,
  name text not null,
  guardian_name text,
  created_at timestamptz not null default now()
);

-- الاشتراكات (الباقات)
create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  teacher_id uuid references teachers(id) on delete set null,
  code text unique,
  total_hours numeric not null,
  used_hours numeric not null default 0,
  starts_at date,
  ends_at date,
  price numeric not null,
  currency text not null,
  payment_status text not null default 'بانتظار الدفع',
  created_at timestamptz not null default now()
);

-- الحصص
create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid references enrollments(id) on delete cascade,
  teacher_id uuid references teachers(id) on delete set null,
  starts_at timestamptz not null,
  duration_minutes int not null default 60,
  meet_link text,
  status text not null default 'مجدولة',
  created_at timestamptz not null default now()
);

-- التقدم والتقارير
create table if not exists progress (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references lessons(id) on delete cascade,
  type text,            -- حفظ / تجويد
  juz_or_page text,
  level int check (level between 1 and 4),
  note text,
  file_url text,
  created_at timestamptz not null default now()
);

-- المدفوعات
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid references enrollments(id) on delete cascade,
  method text,
  amount numeric not null,
  currency text not null,
  status text not null default 'بانتظار التأكيد',
  receipt_url text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

-- المحادثات (البوت)
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  channel text,
  direction text,
  content text,
  is_ai boolean not null default false,
  created_at timestamptz not null default now()
);

-- الموافقات
create table if not exists consents (
  id uuid primary key default gen_random_uuid(),
  subject_type text,
  subject_id uuid,
  consent_type text,
  version text,
  granted_at timestamptz not null default now()
);

-- الإحالات
create table if not exists referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid,
  referred_id uuid,
  status text not null default 'جديد',
  offer text,
  created_at timestamptz not null default now()
);

-- تفعيل RLS
alter table leads enable row level security;
alter table teachers enable row level security;
alter table students enable row level security;
alter table enrollments enable row level security;
alter table lessons enable row level security;
alter table progress enable row level security;
alter table payments enable row level security;
alter table messages enable row level security;
alter table consents enable row level security;
alter table referrals enable row level security;

-- الموقع يرسل الاستفسارات عبر API خادمي (service role)،
-- فلا نحتاج سياسة insert عامة على leads.
-- أضف سياسات القراءة/الكتابة الأدمن بعد إنشاء Auth.
