import React from 'react'
import style from "../sideBar.module.css"
import { SideBarItemTitleProps } from '../../../types/sideBar/SideBarTypes'
import useBranding from '../../../hooks/branding/useBranding'
import { applyBranding } from '../../../utils/branding/applyBranding'

export default function SideBarItemTitle(props: SideBarItemTitleProps): React.ReactElement {
  const { title } = props;
  const branding = useBranding()

  return (
    <span className={style.sideBarItemTitle}>{applyBranding(title, branding)}</span>
  )
}
