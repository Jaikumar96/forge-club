import { Dumbbell, Flame, HeartPulse, ShieldCheck, Sparkles, Users } from 'lucide-react'

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Programs', href: '/programs' },
  { label: 'The Club', href: '/club' },
  { label: 'Coaches', href: '/coaches' },
  { label: 'Membership', href: '/membership' },
  { label: 'Contact', href: '/contact' },
]

export const contact = {
  addressLine1: '100 Feet Road, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038',
  phone: '+91 80 4718 2200',
  phoneHref: '+918047182200',
  email: 'hello@forgestrength.in',
  staffedHours: 'Staffed 5:30am–10:30pm',
  memberHours: 'Member access 24/7',
}

export const stats = [
  { value: 1800, suffix: '+', label: 'Members strong' },
  { value: 36, suffix: '', label: 'Weekly classes' },
  { value: 12, suffix: '', label: 'Expert coaches' },
  { value: 8, suffix: ' yrs', label: 'Building better humans' },
]

export const programs = [
  {
    id: 'strength',
    number: '01',
    name: 'Strength Lab',
    category: 'Build',
    description: 'Master the fundamentals and build real strength with progressive, coach-led barbell training.',
    longDescription: 'Small-group strength coaching built around the squat, bench, deadlift, press, and pull. Every eight-week block has a clear focus, measurable targets, and a plan that scales to your experience.',
    duration: '55 min',
    level: 'All levels',
    image: `${import.meta.env.BASE_URL}images/program-strength.jpg`,
    alt: 'Athlete training with a barbell in the strength lab',
    icon: Dumbbell,
    highlights: ['Coach-led technique', 'Progressive programming', 'Monthly strength testing'],
  },
  {
    id: 'conditioning',
    number: '02',
    name: 'Engine Room',
    category: 'Condition',
    description: 'Intervals, sled work, and rowing drills that sharpen your engine without losing your edge.',
    longDescription: 'A high-energy conditioning class that blends intervals, carries, sled pushes, rowing, and bodyweight work. Expect smart pacing, scalable efforts, and a session that leaves you better than when you walked in.',
    duration: '45 min',
    level: 'All levels',
    image: `${import.meta.env.BASE_URL}images/program-conditioning.jpg`,
    alt: 'Athlete driving through a high-energy conditioning session',
    icon: Flame,
    highlights: ['Interval-based conditioning', 'Scalable for every fitness level', 'Heart-rate tracking'],
  },
  {
    id: 'recovery',
    number: '03',
    name: 'Recovery Studio',
    category: 'Restore',
    description: 'Mobility, guided breathwork, and recovery rituals that keep you moving well and training hard.',
    longDescription: 'A quieter room with a purpose. Guided mobility, breathwork, foam rolling, and recovery coaching help you move better, manage stress, and stay consistent with your training.',
    duration: '50 min',
    level: 'All levels',
    image: `${import.meta.env.BASE_URL}images/program-recovery.jpg`,
    alt: 'Guided mobility and recovery work in the studio',
    icon: HeartPulse,
    highlights: ['Guided mobility', 'Breathwork and stress support', 'Recovery education'],
  },
]

export const plans = [
  {
    name: 'Open Gym',
    monthly: 1499,
    annual: 1199,
    description: 'Train on your schedule with full access to the floor.',
    features: ['24/7 gym access', 'Strength & cardio equipment', 'Monthly progress check-in', 'FORGE member app access'],
  },
  {
    name: 'All Access',
    monthly: 2499,
    annual: 1999,
    description: 'Everything you need to train, recover, and progress.',
    features: ['Everything in Open Gym', 'Unlimited group classes', 'Recovery studio access', 'Quarterly InBody scan', '1 guest pass every month'],
    featured: true,
  },
  {
    name: 'Performance',
    monthly: 4499,
    annual: 3599,
    description: 'Personal coaching and a plan built around your goals.',
    features: ['Everything in All Access', '2 personal training sessions', 'Custom nutrition roadmap', 'Monthly coaching review', 'Priority class booking'],
  },
]

export const coaches = [
  {
    name: 'Arjun Mehta',
    role: 'Head of Strength',
    credential: 'CSCS · 10 years coaching',
    image: `${import.meta.env.BASE_URL}images/coach-arjun.jpg`,
    alt: 'Strength coach working with a dumbbell in the gym',
    quote: 'Strong is a skill. We teach it.',
    specialty: 'Barbell strength, powerlifting, return to training',
  },
  {
    name: 'Riya Kapoor',
    role: 'Conditioning & Movement',
    credential: 'ACSM-CPT · 8 years coaching',
    image: `${import.meta.env.BASE_URL}images/coach-riya.jpg`,
    alt: 'Conditioning coach Riya Kapoor',
    quote: 'Move better. Go further.',
    specialty: 'Conditioning, fat loss, functional movement',
  },
  {
    name: 'Kabir Singh',
    role: 'Yoga & Recovery',
    credential: 'RYT-500 · 7 years coaching',
    image: `${import.meta.env.BASE_URL}images/coach-kabir.jpg`,
    alt: 'Recovery coach Kabir Singh',
    quote: 'Recovery is part of the work.',
    specialty: 'Mobility, yoga, breathwork, stress management',
  },
]

export const testimonials = [
  {
    quote: 'I came in wanting to get stronger. I stayed because the coaches actually pay attention, the energy is unreal, and every session has a purpose.',
    name: 'Rahul Sharma',
    detail: 'Member since 2023 · All Access',
    result: 'Added 42 kg across the big three',
    image: `${import.meta.env.BASE_URL}images/member-rahul.jpg`,
  },
  {
    quote: 'FORGE changed how I think about training. It is the first place where I feel challenged, supported, and completely comfortable being a beginner.',
    name: 'Ananya Iyer',
    detail: 'Member since 2024 · All Access',
    result: 'First pull-up, first 10K, strongest year yet',
    image: `${import.meta.env.BASE_URL}images/member-ananya.jpg`,
  },
  {
    quote: 'The programming is smart, the community is genuine, and the results speak for themselves. My back pain is gone and I am lifting more than ever.',
    name: 'Vikram Rao',
    detail: 'Member since 2022 · Performance',
    result: 'Pain-free training and a new 180 kg deadlift',
    image: `${import.meta.env.BASE_URL}images/member-vikram.jpg`,
  },
]

export const facilities = [
  { icon: Dumbbell, title: 'Strength floor', text: 'Competition racks, calibrated plates, dumbbells, and dedicated platforms.' },
  { icon: Flame, title: 'Conditioning zone', text: 'Sleds, rowers, assault bikes, and open turf for engine-building sessions.' },
  { icon: HeartPulse, title: 'Recovery studio', text: 'A calm space for mobility, breathwork, guided stretching, and recovery.' },
  { icon: Users, title: 'Group studio', text: 'A dedicated studio for small-group coaching with room to move.' },
  { icon: ShieldCheck, title: 'Secure lockers', text: 'Daily lockers, clean changing rooms, showers, and secure storage.' },
  { icon: Sparkles, title: 'Member lounge', text: 'Filtered water, protein shakes, Wi-Fi, and space to reset between sessions.' },
]

export const schedule = [
  { time: '06:30 am', monday: 'Strength Lab', tuesday: 'Engine Room', wednesday: 'Strength Lab', thursday: 'Engine Room', friday: 'Strength Lab', saturday: 'Engine Room' },
  { time: '08:00 am', monday: 'Yoga & Mobility', tuesday: 'Yoga & Mobility', wednesday: 'Yoga & Mobility', thursday: 'Yoga & Mobility', friday: 'Yoga & Mobility', saturday: 'Yoga & Mobility' },
  { time: '07:30 pm', monday: 'Strength Lab', tuesday: 'Engine Room', wednesday: 'Strength Lab', thursday: 'Engine Room', friday: 'Strength Lab', saturday: 'Yoga & Mobility' },
]

export const faqs = [
  {
    question: 'Do I need experience before joining?',
    answer: 'Not at all. Every class and training plan scales to your current level. Your first session includes a coach-led introduction and movement screen.',
  },
  {
    question: 'Can I try FORGE before becoming a member?',
    answer: 'Yes. Every plan includes a 7-day free trial with full access to the gym, group classes, and recovery studio.',
  },
  {
    question: 'Are classes included in the membership?',
    answer: 'Classes are included with All Access and Performance. Open Gym members can add a class pack whenever they need one.',
  },
  {
    question: 'Do you offer personal training?',
    answer: 'Yes. Performance includes two personal training sessions each month, and one-to-one coaching is available for every membership.',
  },
  {
    question: 'Are there women-only training hours?',
    answer: 'We offer women-only coaching windows every weekday from 10am to 12pm, with female coaches available throughout.',
  },
  {
    question: 'Can I pay through UPI or card?',
    answer: 'Yes. We accept UPI, all major debit and credit cards, and net banking. Annual plans can also be paid through bank transfer.',
  },
]

export const formatINR = (value) => value.toLocaleString('en-IN')
