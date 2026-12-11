/**
 * TASK 2: THE UNEXPECTED JOURNEY (🎯 Nhiệm vụ 2: Chuyến đi bất ngờ)
 * Problem scenario: Robot travels 1.2 km at constant speed 4 m/s. Student finds time in minutes.
 * Standardized initial trial run: 4 m/s in 240 s -> stops at 960 m (short of 1200 m).
 * Follow-up lookback uses open, neutral questions without spoiler guidance:
 * - What do you observe?
 * - Did the result reach the target?
 * - How did the running time affect the distance traveled?
 * - What would you like to adjust?
 * Adjusted run: 4 m/s for 300 s -> reaches 1200 m (1.2 km = 1200 m, 300 s = 5 minutes).
 */

window.Task2Fix = {
  id: 'task2-fix',
  title: 'Task 2: The Unexpected Journey',
  titleVi: 'Nhiệm vụ 2: Chuyến đi bất ngờ',
  badge: '🎯 Level 2',
  tagline: 'Check, detect, explain, and adjust',
  taglineVi: 'Kiểm tra, phát hiện, giải thích và điều chỉnh',

  // Problem description: neutral, accurate
  descriptionEn: 'A [robot]* needs to [travel]* 1.2 [kilometer]*s at a constant [speed]* of 4 [meter]*s per [second]*. How many [minute]*s does the [robot]* need to [reach]* the [destination]*?',
  descriptionVi: 'Một rô-bốt cần di chuyển quãng đường 1,2 km với vận tốc không đổi 4 mét/giây. Hỏi rô-bốt cần bao nhiêu phút để đến đích?',

  // Problem parameters
  trackLength: 1400, // 1400m track on canvas (allows clear view of 960m stop and 1200m target)
  targetDistance: 1200, // 1.2 km = 1200 m
  robotSpeed: 4, // 4 m/s
  trialTime: 240, // standardized initial simulation: 4 * 240 = 960 m
  correctTime: 300, // 1200 / 4 = 300 s = 5 minutes
  unit: 'm',
  speedUnit: 'm/s',
  timeUnit: 's',
  timeScale: 50.0, // 240s runs in 4.8s, 300s runs in 6s real time

  // Step 1: Understand
  step1: {
    promptEn: 'Identify the given quantities and unit conversions from the problem:',
    promptVi: 'Xác định các dữ kiện và phép đổi đơn vị từ đề bài:',
    fields: [
      { key: 'distance_km', label: 'Given Distance (km)', labelVi: 'Quãng đường đã cho (km)', unit: 'km', expected: 1.2 },
      { key: 'distance_m', label: 'Convert to meters', labelVi: 'Quy đổi sang mét', unit: 'm', expected: 1200 },
      { key: 'speed', label: 'Speed (v)', labelVi: 'Vận tốc (v)', unit: 'm/s', expected: 4 }
    ],
    targetQuestionEn: 'What is the required target quantity and unit to find?',
    targetQuestionVi: 'Đại lượng và đơn vị cần tìm trong đề bài là gì?',
    targetOptions: [
      { id: 'time_minutes', label: 'Time in minutes', correct: true },
      { id: 'speed_ms', label: 'Speed in m/s', correct: false },
      { id: 'distance_km', label: 'Distance in km', correct: false }
    ]
  },

  // Step 2: Plan
  step2: {
    promptEn: 'Calculate the time required to reach the destination:',
    promptVi: 'Tính thời gian cần thiết để đến đích:',
    formulaOptions: [
      { id: 'f1', text: 'Time = Distance ÷ Speed', formula: 't = s ÷ v', correct: true },
      { id: 'f2', text: 'Time = Distance × Speed', formula: 't = s × v', correct: false },
      { id: 'f3', text: 'Time = Distance − Speed', formula: 't = s - v', correct: false }
    ],
    calcPromptEn: 'Enter the calculated time in seconds:',
    calcPromptVi: 'Nhập thời gian tính bằng giây:',
    expectedResult: 300,
    resultUnit: 's',
    projectedParamsEn: 'Theoretical time needed for 1,200 m:',
    projectedParamsVi: 'Thời gian lý thuyết cần để tới mốc 1200m:'
  },

  // Step 3: Execute (Initial Trial Run)
  step3: {
    promptEn: 'Test the proposed trial run (Time = 240 s) on the Virtual Robot Track to observe the outcome:',
    promptVi: 'Chạy thử phương án đề xuất (Thời gian = 240 giây) trên Virtual Robot Track để quan sát kết quả:',
    defaultSpeed: 4,
    defaultTime: 240, // 240 seconds standardized trial run
    lockParameters: true,
    canEditSpeed: false,
    canEditTime: false
  },

  // Step 4: Look Back
  step4: {
    checkQuestionEn: 'Did the robot reach the 1,200 m destination on this run?',
    checkQuestionVi: 'Kết quả có đạt mục tiêu (đích 1200 m) không?',

    // Neutral observation questions after run
    observationQuestionEn: 'Where did the robot stop relative to the destination marker?',
    observationQuestionVi: 'Em nhận thấy điều gì trên đường chạy?',
    discrepancyQuestionEn: 'Where did the robot stop relative to the destination marker?',
    discrepancyQuestionVi: 'Em nhận thấy điều gì trên đường chạy?',
    discrepancyOptions: [
      { id: 'shortfall_960m', label: 'The robot stopped before the destination marker', correct: true },
      { id: 'overshot_1200m', label: 'The robot traveled beyond the destination marker', correct: false },
      { id: 'stopped_start', label: 'The robot stopped at the start line', correct: false }
    ],

    reasonQuestionEn: 'How did the running time affect the distance traveled?',
    reasonQuestionVi: 'Theo em, tại sao điều này xảy ra?',
    diagnosisQuestionEn: 'How did the running time affect the distance traveled?',
    diagnosisQuestionVi: 'Theo em, tại sao điều này xảy ra?',
    diagnosisOptions: [
      { id: 'ran_240s_only', label: 'The running time was too short', correct: true },
      { id: 'target_moved', label: 'The target destination moved further away', correct: false },
      { id: 'speed_slowed', label: 'The robot stopped because the battery drained', correct: false }
    ],

    adjustmentQuestionEn: 'What would you like to adjust?',
    adjustmentQuestionVi: 'Em muốn thay đổi điều gì?',
    revisionPromptEn: 'Enter the adjusted Time parameter for the robot (in seconds):',
    revisionPromptVi: 'Nhập giá trị Thời gian đã điều chỉnh cho rô-bốt (đơn vị: giây):',
    correctedTimeExpected: 300,

    reflectionPromptEn: 'How did adjusting the time parameter from 240 s to 300 s (5 minutes) allow the robot to reach the 1,200 m destination?',
    reflectionPromptVi: 'Việc điều chỉnh thời gian từ 240 giây lên 300 giây (5 phút) đã giúp rô-bốt đi đến đúng đích 1200 m như thế nào?',

    getMathProof: (inputs) => {
      const v = inputs.step3?.speed !== undefined ? inputs.step3.speed : 4;
      const t = inputs.step3?.time !== undefined ? inputs.step3.time : 300;
      const s = Number((v * t).toFixed(1));
      return `<strong>s = v × t</strong> = ${v} m/s × ${t} s = <strong>${s.toLocaleString('en-US')} m = ${(s / 1000).toLocaleString('en-US')} km</strong><br>${t} s = ${(t / 60).toLocaleString('en-US')} minutes`;
    }
  },

  // Tiered Hints
  hints: [
    {
      level: 1,
      title: 'Converting the distance',
      en: '1.2 km = 1,200 m. Look at the canvas ruler: The robot stopped at 960 m. Did it reach the 1,200 m destination marker?',
      vi: '1,2 km = 1200 m. Nhìn vào thước đo đường chạy: Rô-bốt dừng ở mốc 960 m. Đã đến vạch đích 1200 m chưa?'
    },
    {
      level: 2,
      title: 'Finding the shortfall',
      en: 'With speed = 4 m/s in 240 s, the robot travels: 4 × 240 = 960 m. It is still 1,200 - 960 = 240 m short. How many seconds does it need for all 1,200 m?',
      vi: 'Với vận tốc 4 m/s trong 240 giây, rô-bốt đi được: 4 × 240 = 960 m. Còn thiếu 1200 - 960 = 240 m. Cần bao nhiêu giây để rô-bốt đi hết 1200 m?'
    },
    {
      level: 3,
      title: 'Adjusting the running time',
      en: 'Time needed: t = 1,200 ÷ 4 = 300 s = 5 minutes. Adjust the robot running time to 300 s to reach the 1,200 m goal!',
      vi: 'Thời gian cần thiết: t = 1200 ÷ 4 = 300 giây = 5 phút. Hãy điều chỉnh thời gian chạy thành 300 giây để rô-bốt đến đúng mốc 1200 m!'
    }
  ]
};
