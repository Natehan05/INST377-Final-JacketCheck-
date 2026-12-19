// picks what to wear based on the temperature and the chance of rain
function getAdvice(temp, rain) {
  let advice = '';

  if (temp < 40) {
    advice = 'Wear a winter coat';
  } else if (temp < 55) {
    advice = 'Wear a jacket';
  } else if (temp < 65) {
    advice = 'Wear a hoodie';
  } else {
    advice = 'Wear a T-shirt';
  }

  if (rain >= 50) {
    advice = advice + ' and bring an umbrella';
  }

  return advice;
}

module.exports = { getAdvice };
