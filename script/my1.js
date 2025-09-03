
let attempts = 0
const maxAttempts = 10
while (attempts < maxAttempts) {
	const password = parseInt(prompt('вгадай  пароль із 4 цифр і забери приз 100$', ''))

	attempts++;
	if (password === 7757) {
		document.write('вітаємо ваш виграш 100$')
		break
	} else if (attempts >= maxAttempts) {
		document.write('акаунт блокнуто	')

		break
	} else {
		alert('невірний пароль,залишилось спроб: ' + (maxAttempts - attempts))
	}
}







