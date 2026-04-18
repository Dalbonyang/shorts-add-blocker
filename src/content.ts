function removeStickers() {
	document.querySelectorAll('yt-overlay-sticker').forEach(el => el.remove())
}

function init() {
	removeStickers()

	const observer = new MutationObserver(() => {
		removeStickers()
	})

	observer.observe(document.body, {
		childList: true,
		subtree: true,
	})

	// 보험
	setInterval(removeStickers, 2000)
}

function waitForBody() {
	if (document.body) return init()
	requestAnimationFrame(waitForBody)
}

waitForBody()
