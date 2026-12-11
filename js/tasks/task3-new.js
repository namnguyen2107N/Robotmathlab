/**
 * TASK 3: THE ON-TIME CHALLENGE (🎯 Nhiệm vụ 3: Thử thách đúng giờ)
 * Problem scenario: Robot travels 1.5 km in 5 minutes at constant speed. Student finds speed in m/s.
 * Conversions: 1.5 km = 1500 m, 5 minutes = 300 s.
 * Formula & Solution: v = s / t = 1500 / 300 = 5 m/s.
 * Running parameters: v = 5 m/s, t = 300 s, s = 1500 m.
 * Target parameter: Speed (v), not time!
 */

window.Task3New = {
  id: 'task3-new',
  title: 'Task 3: The On-Time Challenge',
  titleVi: 'Nhiệm vụ 3: Thử thách đúng giờ',
  badge: '🆕 Level 3',
  tagline: 'Calculate required speed under new conditions',
  taglineVi: 'Tính toán vận tốc cần thiết theo điều kiện mới',

  // Problem description with bracketed vocab terms
  descriptionEn: 'A robot needs to travel a [distance]* of 1.5 [kilometer]*s (1.5 km) in exactly 5 [minute]*s. At what constant [speed]* (in meters per second, m/s) must the [robot]* move to [reach]* the [destination]* on time?',
  descriptionVi: 'Một rô-bốt cần đi quãng đường 1,5 km trong đúng 5 phút. Hỏi rô-bốt phải di chuyển với vận tốc không đổi là bao nhiêu mét trên giây (m/s) để đến đích đúng giờ?',

  // Problem parameters
  trackLength: 1700, // 1700m track on canvas
  targetDistance: 1500, // 1.5 km = 1500 m
  robotSpeed: 5, // 5 m/s
  correctTime: 300, // 5 minutes = 300 seconds
  unit: 'm',
  speedUnit: 'm/s',
  timeUnit: 's',
  timeScale: 50.0, // 300s simulated runs in 6s real time

  // Step 1: Understand
  step1: {
    promptEn: 'Identify the given conditions and unit conversions from the mission briefing:',
    promptVi: 'Xác định các dữ kiện và phép đổi đơn vị từ đề bài:',
    fields: [
      { key: 'distance_km', label: 'Distance (km)', labelVi: 'Quãng đường (km)', unit: 'km', expected: 1.5 },
      { key: 'distance_m', label: 'Convert to meters', labelVi: 'Quy đổi sang mét', unit: 'm', expected: 1500 },
      { key: 'time_min', label: 'Time in minutes', labelVi: 'Thời gian theo phút', unit: 'min', expected: 5 },
      { key: 'time_s', label: 'Convert to seconds', labelVi: 'Quy đổi sang giây', unit: 's', expected: 300 }
    ],
    targetQuestionEn: 'What is the target quantity you need to calculate for this mission?',
    targetQuestionVi: 'Đại lượng nào cần phải tính toán trong nhiệm vụ này?',
    targetOptions: [
      { id: 'speed', label: 'Speed in m/s', correct: true },
      { id: 'time', label: 'Time in seconds', correct: false },
      { id: 'distance', label: 'Distance already given', correct: false }
    ]
  },

  // Step 2: Plan (Calculate Speed: v = s / t)
  step2: {
    promptEn: 'Formulate the mathematical formula to find speed and calculate:',
    promptVi: 'Thiết lập công thức tính vận tốc và thực hiện phép tính:',
    formulaOptions: [
      { id: 'f1', text: 'Speed = Distance ÷ Time', formula: 'v = s ÷ t', correct: true },
      { id: 'f2', text: 'Speed = Distance × Time', formula: 'v = s × t', correct: false },
      { id: 'f3', text: 'Speed = Time ÷ Distance', formula: 'v = t ÷ s', correct: false }
    ],
    calcPromptEn: 'Calculate the required speed in m/s:',
    calcPromptVi: 'Tính vận tốc cần thiết theo đơn vị m/s:',
    expectedResult: 5,
    resultUnit: 'm/s',
    projectedParamsEn: 'Calculated Speed parameter to set on robot:',
    projectedParamsVi: 'Vận tốc đã tính để cài đặt cho rô-bốt:'
  },

  // Step 3: Execute (Student enters the calculated speed; time is given as 300s)
  step3: {
    promptEn: 'Enter the speed you calculated. The robot will run for 300 s (5 minutes).',
    promptVi: 'Nhập vận tốc em đã tính; thời gian của nhiệm vụ được cố định. Sau đó kiểm tra trên Virtual Robot Track:',
    defaultTime: 300,
    defaultSpeed: 5,
    lockParameters: true,
    canEditSpeed: false,
    canEditTime: false, // Time is fixed by the problem (5 min = 300 s)
    targetParam: 'speed',
    noteEn: 'Use your calculated speed to test whether the robot reaches the destination on time.',
    noteVi: 'Dùng vận tốc em đã tính để kiểm tra rô-bốt có đến đích đúng giờ không.'
  },

  // Step 4: Look Back
  step4: {
    checkQuestionEn: 'Did the robot reach the 1,500 m destination accurately in 300 s (5 minutes)?',
    checkQuestionVi: 'Rô-bốt có đến chính xác mốc 1500 m trong 300 giây (5 phút) không?',
    discrepancyQuestionEn: 'Verify your calculated speed against the simulation outcome:',
    discrepancyQuestionVi: 'Kiểm chứng kết quả tính vận tốc với kết quả mô phỏng thực tế:',
    discrepancyOptions: [
      { id: 'reached_1500', label: 'The robot reached the destination exactly on time', correctForSuccess: true },
      { id: 'under_1500', label: 'Stopped short of 1,500 m (Speed was too slow)', correctForShort: true },
      { id: 'over_1500', label: 'Traveled beyond 1,500 m (Speed was too fast)', correctForFar: true }
    ],
    reflectionPromptEn: 'Reflect on this mission: To travel 1.5 km in 5 minutes, why did we convert units to meters and seconds before calculating speed (v = s ÷ t)?',
    reflectionPromptVi: 'Suy ngẫm: Để đi quãng đường 1,5 km trong 5 phút, tại sao chúng ta cần đổi đơn vị sang mét và giây trước khi tính vận tốc (v = s ÷ t)?',

    getMathProof: (inputs) => {
      const v = inputs.step3?.speed !== undefined ? inputs.step3.speed : 5;
      const t = inputs.step3?.time !== undefined ? inputs.step3.time : 300;
      const s = Number((v * t).toFixed(1));
      return `<strong>s = v × t</strong> = ${v} m/s × ${t} s = <strong>${s.toLocaleString('en-US')} m = ${(s / 1000).toLocaleString('en-US')} km</strong><br>v = s ÷ t = 1,500 ÷ 300 = 5 m/s`;
    }
  },

  // Tiered Hints
  hints: [
    {
      level: 1,
      title: 'Converting the units',
      en: 'First convert: 1.5 km = 1,500 m, and 5 minutes = 300 s. The target quantity to find is Speed (v) in m/s.',
      vi: 'Đổi đơn vị trước: 1,5 km = 1500 m, và 5 phút = 300 giây. Đại lượng cần tìm là Vận tốc (v) theo đơn vị m/s.'
    },
    {
      level: 2,
      title: 'Choosing the speed formula',
      en: 'To find Speed when you know Distance and Time, use: Speed = Distance ÷ Time (v = s ÷ t = 1,500 ÷ 300).',
      vi: 'Muốn tìm Vận tốc khi biết Quãng đường và Thời gian, dùng công thức: Vận tốc = Quãng đường ÷ Thời gian (v = s ÷ t = 1500 ÷ 300).'
    },
    {
      level: 3,
      title: 'Calculating the speed',
      en: '1,500 ÷ 300 = 5 m/s. Set speed = 5 m/s on your robot to reach 1,500 m in exactly 5 minutes.',
      vi: '1500 ÷ 300 = 5 m/s. Cài đặt vận tốc = 5 m/s cho rô-bốt để đi hết 1500 m trong đúng 5 phút.'
    }
  ]
};
