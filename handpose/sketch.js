function draw() {
  image(video, 0, 0, width, height);

  // 1. 손에 여러 개의 점 찍기 (모든 마디)
  if (hands.length > 0) {
    for (let hand of hands) {
      for (let i = 0; i < hand.keypoints.length; i++) {
        let keypoint = hand.keypoints[i];
        fill(0, 255, 0); // 손은 초록색
        noStroke();
        circle(keypoint.x, keypoint.y, 8);
      }
    }
  }

  // 2. 눈과 코에 여러 개의 점 찍기
  if (faces.length > 0) {
    let face = faces[0];

    for (let i = 0; i < face.keypoints.length; i++) {
      let kp = face.keypoints[i];
      
      // 코 부분 인덱스 (1, 2, 3, 4, 5, 6, 168, 197 등)
      let isNose = (i >= 0 && i <= 6) || i === 168 || i === 197;
      
      // 왼쪽 눈 주변 인덱스
      let isLeftEye = (i >= 33 && i <= 43) || (i >= 133 && i <= 143);
      
      // 오른쪽 눈 주변 인덱스
      let isRightEye = (i >= 263 && i <= 273) || (i >= 362 && i <= 372);

      if (isNose || isLeftEye || isRightEye) {
        fill(255, 255, 0); // 눈과 코는 노란색
        noStroke();
        circle(kp.x, kp.y, 4); // 얼굴 점은 조금 더 작게
      }
    }
  }
}