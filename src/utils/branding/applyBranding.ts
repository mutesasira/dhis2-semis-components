type BrandingConfig = {
    appName?: string
    studentLabel?: string
    studentLabelPlural?: string
}

const normalize = (value?: string) => (value ?? "").trim()

const applyBranding = (value: string, branding: BrandingConfig): string => {
    if (!value) return value

    const appName = normalize(branding?.appName) || "SEMIS"
    const studentLabel = normalize(branding?.studentLabel) || "Student"
    const studentLabelPlural = normalize(branding?.studentLabelPlural) || `${studentLabel}s`

    let output = value

    if (appName) {
        output = output.replace(/SEMIS/gi, appName)
    }

    output = output.replace(/\bStudents\b/gi, (match) =>
        match[0] === match[0].toUpperCase() ? studentLabelPlural : studentLabelPlural.toLowerCase()
    )
    output = output.replace(/\bStudent\b/gi, (match) =>
        match[0] === match[0].toUpperCase() ? studentLabel : studentLabel.toLowerCase()
    )

    return output
}

export { applyBranding }
