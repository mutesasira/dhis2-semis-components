import classNames from 'classnames';
import Badge from '../../badge/Badge';
import style from "../sideBar.module.css"
import { SideBarSubItemProps } from '../../../types/sideBar/SideBarTypes';
import useBranding from '../../../hooks/branding/useBranding';
import { applyBranding } from '../../../utils/branding/applyBranding';

export default function SideBarSubItem(props: SideBarSubItemProps) {
    const { icon, label, badgeInfo, disabled, appUrl, active, action } = props
    const branding = useBranding()
    const brandedLabel = applyBranding(label, branding)

    return (
        <div onClick={action} className={style.subItemLink}>
            <li className={active ? style.sideBarSubItemContainerActive : classNames(style.sideBarSubItemContainer, (Boolean(disabled)) && style.sideBarDisabledSubItem)}>
                <img src={icon} /> <span className={style.sideBarSubItemLabel}>{brandedLabel}</span>
                {badgeInfo ? <div className={style.badgeContainer}><Badge value={badgeInfo} /></div> : null}
                <div className={style.tooltipContainer}>
                    {brandedLabel}
                </div>
            </li>
        </div>
    )
}
