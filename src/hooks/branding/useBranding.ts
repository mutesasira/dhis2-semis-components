import { useRecoilValue } from "recoil"
import { DataStoreState } from "../../schemas/dataStore"

type BrandingConfig = {
    appName?: string
    studentLabel?: string
    studentLabelPlural?: string
}

const useBranding = () => {
    const dataStore = useRecoilValue(DataStoreState) as any[]
    const branding: BrandingConfig =
        dataStore?.find((item) => item?.branding)?.branding ??
        dataStore?.find((item) => item?.key === "student")?.branding ??
        dataStore?.[0]?.branding ??
        {}

    const appName = branding?.appName?.trim() || "SEMIS"
    const studentLabel = branding?.studentLabel?.trim() || "Student"
    const studentLabelPlural = branding?.studentLabelPlural?.trim() || `${studentLabel}s`

    return { appName, studentLabel, studentLabelPlural }
}

export default useBranding
