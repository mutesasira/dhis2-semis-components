import styles from "./infoPage.module.css"
import { type InfoTypes } from '../../types/info/infoPageTypes'
import Text from '../text/Text'
import { Paper } from "@mui/material"
import useBranding from "../../hooks/branding/useBranding"
import { applyBranding } from "../../utils/branding/applyBranding"

export default function InfoPage(props: InfoTypes) {
    const { sections, title, fontWeigth = 'bold' } = props
    const branding = useBranding()

    return (
        <div className={styles.containerInit}>
            <Paper elevation={1} className={styles.paperInit}>
                {title && <Text label={applyBranding(title, branding)} type='title' weight={fontWeigth} />}
                {
                    sections.map((section) => {
                        return (
                            <>
                                <span>{applyBranding(section.sectionTitle, branding)}</span>
                                <ul>
                                    {
                                        section.instructions.map((instruction) => <li className={styles.paperOtherText}>{applyBranding(instruction, branding)}</li>)
                                    }
                                </ul>
                            </>
                        )
                    })
                }
            </Paper>
        </div>
    )
}
