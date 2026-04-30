import { useEffect, useMemo, useState } from 'react'
import bgImg from './assets/bg.png'
import logoImg from './assets/logo.jpg'
import './App.css'

const APP_NAME = 'first_patient_cure'

const stages = [
  { id: 'symptoms', label: 'Symptoms', icon: 'activity' },
  { id: 'appointment', label: 'Book', icon: 'calendar' },
  { id: 'visit', label: 'Visit', icon: 'map' },
  { id: 'followup', label: 'Home', icon: 'home' },
]

const stageIds = stages.map((stage) => stage.id)

const symptomOptions = [
  {
    id: 'breathing',
    label: 'Hard to breathe',
    plainLabel: 'Breathing is hard',
    area: 'Chest',
    weight: 7,
    urgent: true,
  },
  {
    id: 'chest',
    label: 'Chest pain',
    plainLabel: 'Chest pain',
    area: 'Chest',
    weight: 7,
    urgent: true,
  },
  {
    id: 'fever',
    label: 'Fever or chills',
    plainLabel: 'Fever',
    area: 'Body',
    weight: 3,
  },
  { id: 'cough', label: 'Cough', plainLabel: 'Cough', area: 'Throat', weight: 2 },
  {
    id: 'stomach',
    label: 'Stomach pain',
    plainLabel: 'Belly pain',
    area: 'Belly',
    weight: 4,
  },
  {
    id: 'injury',
    label: 'New injury',
    plainLabel: 'Injury',
    area: 'Body',
    weight: 5,
  },
  {
    id: 'rash',
    label: 'Rash or swelling',
    plainLabel: 'Rash',
    area: 'Skin',
    weight: 3,
  },
  {
    id: 'dizzy',
    label: 'Dizzy or faint',
    plainLabel: 'Dizzy',
    area: 'Head',
    weight: 5,
  },
  {
    id: 'pregnancy',
    label: 'Pregnancy concern',
    plainLabel: 'Pregnancy help',
    area: 'Care',
    weight: 5,
  },
  {
    id: 'unsure',
    label: 'I am not sure',
    plainLabel: 'Not sure',
    area: 'Guide me',
    weight: 1,
  },
]

const durations = [
  { id: 'now', label: 'Now', weight: 3 },
  { id: 'today', label: 'Today', weight: 2 },
  { id: 'days', label: '2+ days', weight: 1 },
]

const clinics = [
  { id: 'general', label: 'General care', queue: '12 min', desk: 'A1' },
  { id: 'family', label: 'Family clinic', queue: '18 min', desk: 'B2' },
  { id: 'urgent', label: 'Urgent care', queue: 'Now', desk: 'E4' },
]

const slots = [
  { id: 'morning', label: '09:10', hint: 'Shortest wait' },
  { id: 'midday', label: '12:40', hint: 'Near pharmacy' },
  { id: 'evening', label: '16:20', hint: 'After work' },
]

const visitSteps = [
  { id: 'gate', label: 'Main gate', detail: 'Show visit card' },
  { id: 'reception', label: 'Reception', detail: 'Desk check-in' },
  { id: 'triage', label: 'Triage room', detail: 'Vitals and priority' },
  { id: 'doctor', label: 'Doctor', detail: 'Consultation' },
  { id: 'pharmacy', label: 'Pharmacy', detail: 'Medicines and notes' },
]

const followupItems = [
  { id: 'medicine', label: 'Medicine taken' },
  { id: 'water', label: 'Water or food kept down' },
  { id: 'rest', label: 'Rest plan clear' },
  { id: 'warning', label: 'Warning signs reviewed' },
]

const supportStarters = [
  'You are doing the right thing by paying attention to your body.',
  'Small clear steps can make care feel less overwhelming.',
  'You do not have to solve everything at once; start with the next safe step.',
  'Asking for help early is a strong and wise choice.',
]

const supportClosers = [
  'Keep breathing slowly and follow the care step in front of you.',
  'Save your energy; let the clinic team help with the next decision.',
  'Stay close to someone you trust if you feel weak or worried.',
  'Your symptoms matter, and support is available.',
]

const conditionProfiles = [
  {
    id: 'urgent',
    name: 'Urgent warning signs',
    description: 'Breathing trouble, chest pain, fainting, or severe symptoms.',
    weights: { breathing: 48, chest: 48, dizzy: 18, pregnancy: 10 },
    quote: 'Do not wait when breathing or chest symptoms feel serious.',
    action:
      'Seek emergency help now if breathing is hard, chest pain is strong, you faint, or symptoms feel severe.',
  },
  {
    id: 'respiratory',
    name: 'Respiratory infection',
    description: 'Cold, flu, COVID-like illness, or chest infection.',
    weights: { fever: 34, cough: 34, breathing: 18, chest: 8, dizzy: 6 },
    quote: 'Rest, fluids, and timely care help your body recover.',
    action:
      'Wear a mask around others, drink fluids, rest, and ask the clinic about testing if fever or cough is present.',
  },
  {
    id: 'stomach',
    name: 'Stomach infection or irritation',
    description: 'Stomach upset, gastritis, food illness, or dehydration risk.',
    weights: { stomach: 45, fever: 18, dizzy: 16, pregnancy: 8 },
    quote: 'Small sips and early help can prevent dehydration.',
    action:
      'Take small sips of water or oral rehydration. Get care quickly for severe belly pain, blood, fainting, or repeated vomiting.',
  },
  {
    id: 'allergy',
    name: 'Allergic reaction or skin infection',
    description: 'Rash, swelling, hives, or irritated skin.',
    weights: { rash: 52, breathing: 24, fever: 12 },
    quote: 'Skin changes matter, especially when breathing changes too.',
    action:
      'Avoid possible triggers. Get urgent help if rash comes with face/lip swelling, breathing trouble, or dizziness.',
  },
  {
    id: 'injury',
    name: 'Injury, sprain, or fracture',
    description: 'Pain after a fall, hit, twist, or new wound.',
    weights: { injury: 70, dizzy: 10, chest: 8 },
    quote: 'Protect the painful area and let a clinician check it.',
    action:
      'Rest the injured area. Seek urgent care for heavy bleeding, deformity, numbness, or pain that is getting worse.',
  },
  {
    id: 'pregnancy',
    name: 'Pregnancy-related concern',
    description: 'Symptoms during pregnancy or within a year after birth.',
    weights: {
      pregnancy: 55,
      dizzy: 18,
      stomach: 16,
      fever: 16,
      chest: 20,
      breathing: 20,
    },
    quote: 'In pregnancy, it is always right to ask for help early.',
    action:
      'Tell the clinic if you are pregnant or recently gave birth. Seek immediate care for fever, chest pain, trouble breathing, fainting, or severe belly pain.',
  },
  {
    id: 'dehydration',
    name: 'Dehydration or low blood pressure',
    description: 'Dizziness, weakness, fever, vomiting, or poor fluid intake.',
    weights: { dizzy: 42, fever: 18, stomach: 18, pregnancy: 10 },
    quote: 'Sit down, sip slowly, and ask for help if you feel faint.',
    action:
      'Sit or lie down safely and sip fluids. Get care if you faint, feel confused, or cannot keep fluids down.',
  },
  {
    id: 'stress',
    name: 'Stress, panic, or breathing episode',
    description: 'Chest tightness, dizziness, or fast breathing can overlap.',
    weights: { breathing: 20, chest: 18, dizzy: 18, unsure: 10 },
    quote: 'Slow breathing can help, but serious symptoms still need care.',
    action:
      'Sit upright and take slow breaths. If chest pain or breathing trouble is new, severe, or does not settle, seek urgent care.',
  },
]

function readStoredState(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => readStoredState(key, fallback))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Local storage can be unavailable in private or restricted browsers.
    }
  }, [key, value])

  return [value, setValue]
}

function Icon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  const icons = {
    activity: (
      <svg {...common}>
        <path d="M4 13h3l2-6 4 12 2-6h5" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <path d="M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      </svg>
    ),
    map: (
      <svg {...common}>
        <path d="m9 18-5 2V6l5-2 6 2 5-2v14l-5 2-6-2Z" />
        <path d="M9 4v14M15 6v14" />
      </svg>
    ),
    home: (
      <svg {...common}>
        <path d="m4 11 8-7 8 7" />
        <path d="M6 10v9h12v-9" />
        <path d="M10 19v-5h4v5" />
      </svg>
    ),
    arrow: (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    ),
    wifi: (
      <svg {...common}>
        <path d="M5 12.5a10 10 0 0 1 14 0" />
        <path d="M8.5 16a5 5 0 0 1 7 0" />
        <path d="M12 20h.01" />
      </svg>
    ),
    wifiOff: (
      <svg {...common}>
        <path d="m4 4 16 16" />
        <path d="M8.5 8.8a10 10 0 0 1 10.5 3.7" />
        <path d="M5 12.5a10.5 10.5 0 0 1 1.6-1.4" />
        <path d="M8.5 16a5 5 0 0 1 6.3-1" />
        <path d="M12 20h.01" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    ),
    phone: (
      <svg {...common}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9Z" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 6-3 8h18c0-2-3-1-3-8" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </svg>
    ),
    minus: (
      <svg {...common}>
        <path d="M5 12h14" />
      </svg>
    ),
    plus: (
      <svg {...common}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    save: (
      <svg {...common}>
        <path d="M5 3h12l2 2v16H5Z" />
        <path d="M8 3v6h8" />
        <path d="M8 21v-7h8v7" />
      </svg>
    ),
    sun: (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    ),
    moon: (
      <svg {...common}>
        <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z" />
      </svg>
    ),
  }

  return icons[name] || icons.activity
}

function CareMap({ activeStage, priority }) {
  const stageIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.id === activeStage),
  )
  const pathProgress = Math.max(0.2, stageIndex)

  return (
    <div className="care-map" aria-label="Care journey progress">
      <svg viewBox="0 0 320 190" role="img" aria-labelledby="care-map-title">
        <title id="care-map-title">Patient route from symptoms to home care</title>
        <path
          className="map-path"
          d="M42 134 C88 55 135 55 161 111 S226 169 282 73"
        />
        <path
          className="map-path active"
          pathLength="3"
          strokeDasharray={`${pathProgress} 3`}
          d="M42 134 C88 55 135 55 161 111 S226 169 282 73"
        />
        <g className="room room-one">
          <rect x="22" y="112" width="54" height="42" rx="8" />
          <path d="M49 121v24M37 133h24" />
        </g>
        <g className="room room-two">
          <rect x="132" y="88" width="58" height="46" rx="8" />
          <path d="M147 104h28M147 116h20" />
        </g>
        <g className="room room-three">
          <rect x="250" y="48" width="48" height="44" rx="8" />
          <path d="M262 75h24M274 62v24" />
        </g>
        {stages.map((stage, index) => {
          const points = [
            [42, 134],
            [120, 78],
            [198, 145],
            [282, 73],
          ]
          const [cx, cy] = points[index]
          const done = index <= stageIndex

          return (
            <g
              key={stage.id}
              className={`map-node ${done ? 'done' : ''} ${
                stage.id === activeStage ? 'current' : ''
              }`}
            >
              <circle cx={cx} cy={cy} r="13" />
              <foreignObject x={cx - 8} y={cy - 8} width="16" height="16">
                <span className="map-icon">
                  <Icon name={stage.icon} />
                </span>
              </foreignObject>
            </g>
          )
        })}
      </svg>
      <div className={`pulse ${priority.tone}`}>
        <span>{priority.label}</span>
        <strong>{priority.time}</strong>
      </div>
    </div>
  )
}

function getPriority(selectedSymptoms, discomfort, durationId) {
  const selected = symptomOptions.filter((symptom) =>
    selectedSymptoms.includes(symptom.id),
  )

  if (selected.length === 0) {
    return {
      label: 'Start here',
      time: 'Tap one',
      tone: 'routine',
      body: 'Choose every symptom you feel. If you are not sure, choose "I am not sure".',
      plainBody: 'Tap what you feel. If you are not sure, tap "Not sure".',
    }
  }

  const symptomScore = selected.reduce((total, symptom) => total + symptom.weight, 0)
  const durationScore =
    durations.find((duration) => duration.id === durationId)?.weight || 0
  const score = symptomScore + Number(discomfort) + durationScore
  const urgent = selected.some((symptom) => symptom.urgent) || discomfort >= 8

  if (urgent || score >= 18) {
    return {
      label: 'Urgent signal',
      time: 'Get help now',
      tone: 'urgent',
      body: 'Your answers include a warning sign. Seek urgent medical help or emergency care now.',
      plainBody: 'This may be serious. Get emergency help now.',
    }
  }

  if (score >= 10) {
    return {
      label: 'Same-day signal',
      time: 'Today',
      tone: 'today',
      body: 'A same-day appointment is recommended so a clinician can check you soon.',
      plainBody: 'See a nurse or doctor today.',
    }
  }

  return {
    label: 'Routine signal',
    time: 'Next slot',
    tone: 'routine',
    body: 'You can book the next available visit and keep watching for changes.',
    plainBody: 'Choose a visit time. Keep watching how you feel.',
  }
}

function getPossibleMatches(selectedSymptoms, discomfort, durationId) {
  if (!selectedSymptoms.length) {
    return []
  }

  const durationBoost = durationId === 'now' ? 5 : durationId === 'today' ? 3 : 1

  const matches = conditionProfiles
    .map((profile) => {
      const matchedWeight = selectedSymptoms.reduce(
        (total, symptomId) => total + (profile.weights[symptomId] || 0),
        0,
      )
      const possibleWeight = Object.values(profile.weights).reduce(
        (total, weight) => total + weight,
        0,
      )
      const selectedPenalty = Math.max(0, selectedSymptoms.length - 1) * 2
      const severityBoost = Number(discomfort) >= 7 ? 7 : Number(discomfort) >= 4 ? 3 : 0
      const rawScore =
        (matchedWeight / possibleWeight) * 100 + durationBoost + severityBoost - selectedPenalty
      const probability = Math.max(0, Math.min(96, Math.round(rawScore)))

      return {
        ...profile,
        probability,
      }
    })
    .filter((match) => match.probability >= 18)
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 3)

  if (!matches.length) {
    return [
      {
        id: 'general',
        name: 'General health concern',
        description: 'Your symptoms need a simple nurse or doctor check.',
        quote: 'You are doing the right thing by asking for care.',
        action:
          'Book a visit, keep watching your symptoms, and seek urgent help if anything becomes severe.',
        probability: 35,
      },
    ]
  }

  return matches
}

function getCareWords(matches, priority) {
  if (priority.tone === 'urgent') {
    return [
      `${APP_NAME} cannot diagnose you. Your answers include warning signs.`,
      'Call emergency help or go to urgent care now if symptoms are severe.',
      'Stay with another person if you feel faint, confused, or short of breath.',
    ]
  }

  const topMatch = matches[0]

  if (!topMatch) {
    return [
      'Start by selecting what you feel.',
      'Your answers will create a simple care suggestion.',
    ]
  }

  return [
    topMatch.quote,
    topMatch.action,
    'If symptoms get worse or feel unusual for you, contact a clinician.',
  ]
}

function getSymptomPhrase(selectedSymptoms) {
  const labels = selectedSymptoms
    .map((symptomId) => symptomOptions.find((symptom) => symptom.id === symptomId))
    .filter(Boolean)
    .map((symptom) => symptom.plainLabel.toLowerCase())

  if (!labels.length) {
    return 'what you feel'
  }

  if (labels.length === 1) {
    return labels[0]
  }

  return `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}`
}

function getSupportQuotes(matches, priority, selectedSymptoms, discomfort) {
  const topMatch = matches[0]
  const symptomPhrase = getSymptomPhrase(selectedSymptoms)
  const starterIndex = (selectedSymptoms.length + Number(discomfort)) % supportStarters.length
  const closerIndex =
    (selectedSymptoms.join('').length + Number(discomfort)) % supportClosers.length

  if (priority.tone === 'urgent') {
    return [
      `${APP_NAME} says: your safety comes first. Please seek help now.`,
      'You are not alone. Move toward urgent care one step at a time.',
      'Strong symptoms deserve quick support. Call emergency help if you feel unsafe.',
    ]
  }

  if (!topMatch) {
    return [
      `${APP_NAME} is ready when you are. Start by choosing what you feel.`,
      supportStarters[starterIndex],
      supportClosers[closerIndex],
    ]
  }

  return [
    `${APP_NAME} noticed ${symptomPhrase}. ${topMatch.quote}`,
    `${supportStarters[starterIndex]} Your strongest match is ${topMatch.name.toLowerCase()} at ${topMatch.probability}%.`,
    `${supportClosers[closerIndex]} ${topMatch.action}`,
  ]
}

function App() {
  const [activeStage, setActiveStage] = useStoredState(
    'care-active-stage',
    'symptoms',
  )
  const [selectedSymptoms, setSelectedSymptoms] = useStoredState(
    'care-symptoms',
    ['fever'],
  )
  const [duration, setDuration] = useStoredState('care-duration', 'today')
  const [discomfort, setDiscomfort] = useStoredState('care-discomfort', 4)
  const [clinicId, setClinicId] = useStoredState('care-clinic', 'general')
  const [slotId, setSlotId] = useStoredState('care-slot', '')
  const [visitStepId, setVisitStepId] = useStoredState('care-visit-step', 'gate')
  const [followups, setFollowups] = useStoredState('care-followups', ['water'])
  const [note, setNote] = useStoredState('care-note', '')
  const [lowData, setLowData] = useStoredState('care-low-data', false)
  const [largeText, setLargeText] = useStoredState('care-large-text', false)
  const [simpleMode, setSimpleMode] = useStoredState('care-simple-mode', false)
  const [theme, setTheme] = useStoredState('care-theme', 'light')
  const [supportQuoteIndex, setSupportQuoteIndex] = useState(0)
  const [online, setOnline] = useState(() => navigator.onLine)
  const [queued, setQueued] = useStoredState('care-queued-update', false)

  useEffect(() => {
    if (!stageIds.includes(activeStage)) {
      setActiveStage('symptoms')
    }
  }, [activeStage, setActiveStage])

  useEffect(() => {
    const syncOnline = () => setOnline(navigator.onLine)
    window.addEventListener('online', syncOnline)
    window.addEventListener('offline', syncOnline)

    return () => {
      window.removeEventListener('online', syncOnline)
      window.removeEventListener('offline', syncOnline)
    }
  }, [])

  useEffect(() => {
    if (online && queued) {
      const timeout = window.setTimeout(() => setQueued(false), 1200)
      return () => window.clearTimeout(timeout)
    }
  }, [online, queued, setQueued])

  const symptomList = useMemo(
    () => (Array.isArray(selectedSymptoms) ? selectedSymptoms : []),
    [selectedSymptoms],
  )
  const followupList = useMemo(
    () => (Array.isArray(followups) ? followups : []),
    [followups],
  )

  const priority = useMemo(
    () => getPriority(symptomList, discomfort, duration),
    [symptomList, discomfort, duration],
  )
  const possibleMatches = useMemo(
    () => getPossibleMatches(symptomList, discomfort, duration),
    [symptomList, discomfort, duration],
  )
  const careWords = useMemo(
    () => getCareWords(possibleMatches, priority),
    [possibleMatches, priority],
  )
  const supportQuotes = useMemo(
    () => getSupportQuotes(possibleMatches, priority, symptomList, discomfort),
    [possibleMatches, priority, symptomList, discomfort],
  )

  useEffect(() => {
    if (supportQuotes.length < 2) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setSupportQuoteIndex((current) => (current + 1) % supportQuotes.length)
    }, 6500)

    return () => window.clearInterval(interval)
  }, [supportQuotes])

  const selectedClinic =
    clinics.find((clinic) => clinic.id === clinicId) || clinics[0]
  const selectedSlot = slots.find((slot) => slot.id === slotId) || null
  const activeIndex = Math.max(0, stages.findIndex((stage) => stage.id === activeStage))
  const visitIndex = Math.max(
    0,
    visitSteps.findIndex((step) => step.id === visitStepId),
  )
  const followupProgress = Math.round(
    (followupList.length / followupItems.length) * 100,
  )
  const priorityText = simpleMode ? priority.plainBody : priority.body

  const completed = {
    symptoms: symptomList.length > 0,
    appointment: Boolean(slotId),
    visit: visitIndex >= 2,
    followup: followupList.length >= 3,
  }

  const stageHint =
    {
      symptoms:
        symptomList.length > 0
          ? `${symptomList.length} symptom${
              symptomList.length === 1 ? '' : 's'
            } selected`
          : 'Tap what you feel',
      appointment: selectedSlot
        ? `${selectedClinic.label}, ${selectedSlot.label}`
        : 'Pick a visit time',
      visit: `Next: ${visitSteps[visitIndex].label}`,
      followup: `${followupProgress}% home check complete`,
    }[activeStage] || 'Start with symptoms'

  const primaryLabel =
    {
      symptoms: 'Book care',
      appointment: selectedSlot ? 'Go to visit' : `Use ${slots[0].label}`,
      visit:
        visitIndex >= visitSteps.length - 1 ? 'Start home care' : 'Next stop',
      followup: online ? 'Send update' : 'Save update',
    }[activeStage] || 'Continue'

  function toggleSymptom(id) {
    setSelectedSymptoms((current) =>
      (Array.isArray(current) ? current : []).includes(id)
        ? current.filter((symptomId) => symptomId !== id)
        : [...(Array.isArray(current) ? current : []), id],
    )
  }

  function toggleFollowup(id) {
    setFollowups((current) =>
      (Array.isArray(current) ? current : []).includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...(Array.isArray(current) ? current : []), id],
    )
  }

  function adjustDiscomfort(amount) {
    setDiscomfort((current) => Math.min(10, Math.max(0, Number(current) + amount)))
  }

  function handlePrimaryAction() {
    if (activeStage === 'symptoms') {
      setActiveStage('appointment')
      return
    }

    if (activeStage === 'appointment') {
      if (!slotId) {
        setSlotId(slots[0].id)
      }
      setActiveStage('visit')
      return
    }

    if (activeStage === 'visit') {
      if (visitIndex >= visitSteps.length - 1) {
        setActiveStage('followup')
        return
      }
      setVisitStepId(visitSteps[visitIndex + 1].id)
      return
    }

    sendFollowup()
  }

  function sendFollowup() {
    setQueued(!online)
  }

  return (
    <main
      className={`app-shell ${lowData ? 'low-data' : ''} ${
        largeText ? 'large-text' : ''
      } ${simpleMode ? 'simple-mode' : ''} ${
        theme === 'dark' ? 'theme-dark' : 'theme-light'
      }`}
      style={{ '--app-bg-image': lowData ? 'none' : `url(${bgImg})` }}
    >
      <div className="visually-hidden" aria-live="polite">
        {priority.label}. {online ? 'Connected.' : 'Offline mode.'}{' '}
        {queued ? 'Update saved offline.' : ''}
      </div>

      <header className="top-bar">
        <div className="brand-lockup">
          <span className="brand-mark image-mark">
            <img src={logoImg} alt="" />
          </span>
          <div>
            <strong>{APP_NAME}</strong>
            <span>{online ? 'Connected' : 'Offline ready'}</span>
          </div>
        </div>

        <div
          className="header-actions"
          role="group"
          aria-label="Display and data settings"
        >
          <button
            className={simpleMode ? 'pill-toggle active' : 'pill-toggle'}
            type="button"
            aria-pressed={simpleMode}
            onClick={() => setSimpleMode((current) => !current)}
          >
            Plain
          </button>
          <button
            className={largeText ? 'pill-toggle active' : 'pill-toggle'}
            type="button"
            aria-pressed={largeText}
            aria-label="Toggle large text"
            onClick={() => setLargeText((current) => !current)}
          >
            Aa
          </button>
          <button
            className="icon-button"
            type="button"
            title={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
            aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
            aria-pressed={theme === 'dark'}
            onClick={() =>
              setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
            }
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-button"
            type="button"
            title={lowData ? 'Use normal data mode' : 'Use low data mode'}
            aria-label={lowData ? 'Use normal data mode' : 'Use low data mode'}
            aria-pressed={lowData}
            onClick={() => setLowData((current) => !current)}
          >
            <Icon name={lowData ? 'wifiOff' : 'wifi'} />
          </button>
        </div>
      </header>

      <section className="hero-panel">
        <div className="guide-copy">
          <p className="eyebrow">Step {activeIndex + 1} of 4</p>
          <h1>
            {simpleMode
              ? 'We will help you get care.'
              : 'Move through care one clear step at a time.'}
          </h1>
          <p>{priorityText}</p>
          <div className="system-status">
            <span>
              <Icon name={online ? 'wifi' : 'wifiOff'} />
              {online ? 'Online' : 'Offline'}
            </span>
            <span>
              <Icon name="check" />
              Saved
            </span>
            <span>{stageHint}</span>
          </div>
          <aside className="support-quote" aria-live="polite">
            <span>Support quote</span>
            <p>{supportQuotes[supportQuoteIndex % supportQuotes.length]}</p>
          </aside>
          <div className="quick-actions">
            <button
              className="primary-action"
              type="button"
              onClick={handlePrimaryAction}
            >
              <Icon name="arrow" />
              {primaryLabel}
            </button>
            <a className="quiet-action" href="tel:112" aria-label="Call emergency help">
              <Icon name="phone" />
              Emergency
            </a>
          </div>
        </div>
        <CareMap activeStage={activeStage} priority={priority} />
      </section>

      <nav className="stage-tabs" aria-label="Care steps">
        {stages.map((stage) => (
          <button
            key={stage.id}
            type="button"
            className={activeStage === stage.id ? 'active' : ''}
            aria-current={activeStage === stage.id ? 'step' : undefined}
            onClick={() => setActiveStage(stage.id)}
          >
            <span className="stage-icon">
              <Icon name={completed[stage.id] ? 'check' : stage.icon} />
            </span>
            <span>{stage.label}</span>
          </button>
        ))}
      </nav>

      <section className="work-area">
        {activeStage === 'symptoms' && (
          <div className="screen-grid">
            <section className="content-block">
              <div className="block-title">
                <p className="eyebrow">Recognize symptoms</p>
                <h2>What feels wrong?</h2>
              </div>
              <div className="chip-grid">
                {symptomOptions.map((symptom) => (
                  <button
                    key={symptom.id}
                    type="button"
                    aria-pressed={symptomList.includes(symptom.id)}
                    className={
                      symptomList.includes(symptom.id)
                        ? 'symptom-chip selected'
                        : 'symptom-chip'
                    }
                    onClick={() => toggleSymptom(symptom.id)}
                  >
                    <span className="symptom-label">
                      <span>{simpleMode ? symptom.plainLabel : symptom.label}</span>
                      <span className="selection-check">
                        <Icon name={symptomList.includes(symptom.id) ? 'check' : 'plus'} />
                      </span>
                    </span>
                    <small>{symptom.area}</small>
                  </button>
                ))}
              </div>
            </section>

            <aside className="content-block signal-panel">
              <div className="block-title">
                <p className="eyebrow">Care signal</p>
                <h2>{priority.label}</h2>
              </div>
              <p>{priorityText}</p>
              <div className="pain-control">
                <span>Discomfort</span>
                <div className="stepper" aria-label="Discomfort level">
                  <button
                    type="button"
                    aria-label="Lower discomfort"
                    onClick={() => adjustDiscomfort(-1)}
                  >
                    <Icon name="minus" />
                  </button>
                  <strong>{discomfort}/10</strong>
                  <button
                    type="button"
                    aria-label="Raise discomfort"
                    onClick={() => adjustDiscomfort(1)}
                  >
                    <Icon name="plus" />
                  </button>
                </div>
                <input
                  aria-label="Discomfort level"
                  type="range"
                  min="0"
                  max="10"
                  value={discomfort}
                  onChange={(event) => setDiscomfort(Number(event.target.value))}
                />
              </div>
              <div className="segmented-control" aria-label="Symptom start time">
                {durations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={duration === item.id}
                    className={duration === item.id ? 'active' : ''}
                    onClick={() => setDuration(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <section className="match-panel" aria-label="Symptom checkout">
                <div className="block-title">
                  <p className="eyebrow">Self-checkout</p>
                  <h2>Possible causes</h2>
                </div>
                <p className="disclaimer">
                  Match percentages are only estimates from your selected symptoms.
                  They are not a medical diagnosis.
                </p>
                <div className="match-list">
                  {possibleMatches.map((match) => (
                    <article className="match-card" key={match.id}>
                      <div className="match-head">
                        <strong>{match.name}</strong>
                        <span>{match.probability}%</span>
                      </div>
                      <div
                        className="match-meter"
                        aria-label={`${match.name} ${match.probability}% symptom match`}
                      >
                        <span style={{ width: `${match.probability}%` }} />
                      </div>
                      <p>{match.description}</p>
                    </article>
                  ))}
                </div>
                <div className="care-words">
                  <strong>What to do now</strong>
                  {careWords.map((word) => (
                    <p key={word}>{word}</p>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        )}

        {activeStage === 'appointment' && (
          <div className="screen-grid">
            <section className="content-block">
              <div className="block-title">
                <p className="eyebrow">Book appointment</p>
                <h2>Choose a care desk</h2>
              </div>
              <div className="option-list">
                {clinics.map((clinic) => (
                  <button
                    key={clinic.id}
                    type="button"
                    aria-pressed={clinic.id === clinicId}
                    className={
                      clinic.id === clinicId ? 'option-row selected' : 'option-row'
                    }
                    onClick={() => setClinicId(clinic.id)}
                  >
                    <span>
                      <strong>{clinic.label}</strong>
                      <small>Desk {clinic.desk}</small>
                    </span>
                    <em>{clinic.queue}</em>
                  </button>
                ))}
              </div>
            </section>

            <section className="content-block">
              <div className="block-title">
                <p className="eyebrow">Available today</p>
                <h2>Select a time</h2>
              </div>
              <div className="slot-grid">
                {slots.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={slot.id === slotId}
                    className={slot.id === slotId ? 'slot-card selected' : 'slot-card'}
                    onClick={() => setSlotId(slot.id)}
                  >
                    <strong>{slot.label}</strong>
                    <span>{slot.hint}</span>
                  </button>
                ))}
              </div>
              <div className="visit-card" role="status">
                <span className="visit-code">Visit card</span>
                <strong>{selectedSlot ? selectedSlot.label : 'Ready to choose'}</strong>
                <p>
                  {selectedClinic.label}, desk {selectedClinic.desk}. This card is
                  saved on this phone.
                </p>
                <button
                  className="primary-action compact"
                  type="button"
                  onClick={handlePrimaryAction}
                >
                  <Icon name="save" />
                  {selectedSlot ? 'Save visit' : `Use ${slots[0].label}`}
                </button>
              </div>
            </section>
          </div>
        )}

        {activeStage === 'visit' && (
          <div className="screen-grid visit-layout">
            <section className="content-block route-visual">
              <div className="block-title">
                <p className="eyebrow">Hospital navigation</p>
                <h2>Follow the next stop</h2>
              </div>
              <div className="hospital-map" aria-label="Hospital route map">
                {visitSteps.map((step, index) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-current={step.id === visitStepId ? 'step' : undefined}
                    className={`route-stop ${
                      index <= visitIndex ? 'visited' : ''
                    } ${step.id === visitStepId ? 'current' : ''}`}
                    onClick={() => setVisitStepId(step.id)}
                  >
                    <span>{index + 1}</span>
                    <strong>{step.label}</strong>
                  </button>
                ))}
              </div>
            </section>

            <aside className="content-block">
              <div className="block-title">
                <p className="eyebrow">Now</p>
                <h2>{visitSteps[visitIndex].label}</h2>
              </div>
              <p>{visitSteps[visitIndex].detail}</p>
              <dl className="tiny-stats">
                <div>
                  <dt>Desk</dt>
                  <dd>{selectedClinic.desk}</dd>
                </div>
                <div>
                  <dt>Wait</dt>
                  <dd>{selectedClinic.queue}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{selectedSlot ? selectedSlot.label : 'Walk-in'}</dd>
                </div>
              </dl>
              <button
                className="primary-action compact"
                type="button"
                onClick={handlePrimaryAction}
              >
                <Icon name="arrow" />
                {visitIndex >= visitSteps.length - 1 ? 'Start home care' : 'Next stop'}
              </button>
            </aside>
          </div>
        )}

        {activeStage === 'followup' && (
          <div className="screen-grid">
            <section className="content-block">
              <div className="block-title">
                <p className="eyebrow">Follow-up at home</p>
                <h2>Today&apos;s recovery check</h2>
              </div>
              <div
                className="progress-bar"
                role="progressbar"
                aria-label="Follow-up progress"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={followupProgress}
              >
                <span style={{ width: `${followupProgress}%` }} />
              </div>
              <div className="check-list">
                {followupItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={followupList.includes(item.id)}
                    className={
                      followupList.includes(item.id) ? 'check-row selected' : 'check-row'
                    }
                    onClick={() => toggleFollowup(item.id)}
                  >
                    <span className="check-icon">
                      <Icon name={followupList.includes(item.id) ? 'check' : 'plus'} />
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            <section className="content-block">
              <div className="block-title">
                <p className="eyebrow">Nurse update</p>
                <h2>Send a short note</h2>
              </div>
              <textarea
                aria-label="Short update for nurse"
                value={note}
                rows="5"
                onChange={(event) => setNote(event.target.value)}
                placeholder="Example: Fever is lower, still coughing at night."
              />
              <button
                className="primary-action compact"
                type="button"
                onClick={sendFollowup}
              >
                <Icon name={online ? 'bell' : 'wifiOff'} />
                {online ? 'Send update' : 'Save update'}
              </button>
              <p className="status-note" role="status">
                {queued
                  ? 'Saved offline. It will send when the phone reconnects.'
                  : 'Visit details and home checklist are saved on this phone.'}
              </p>
            </section>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
