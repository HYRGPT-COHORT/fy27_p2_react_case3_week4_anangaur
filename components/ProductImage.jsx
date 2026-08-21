import { useMemo, useState } from 'react'

const makePlaceholder = (name) => {
	const label = (name || 'Product').trim().slice(0, 24)
	const escapedLabel = label.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${escapedLabel}"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E6E6E6"/><stop offset="100%" stop-color="#CFCFCF"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="48%" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="700" fill="#5C665F">${escapedLabel}</text></svg>`
	return `data:image/svg+xml;charset=UTF-8,${svg}`
}

export function ProductImage({ source, name }) {
	const [failed, setFailed] = useState(false)
	const imageSource = source?.trim()
	const placeholder = useMemo(() => makePlaceholder(name), [name])

	if (!imageSource || imageSource === 'string' || failed) {
		return <img className="image-placeholder" src={placeholder} alt={name || 'Product image unavailable'} />
	}

	return <img src={imageSource} alt={name} onError={() => setFailed(true)} />
}
