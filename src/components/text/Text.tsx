import React from "react";
import classNames from "classnames";
import styles from "./text.module.css";
import { TextProps } from "../../types/text/TextProps";
import useBranding from "../../hooks/branding/useBranding";
import { applyBranding } from "../../utils/branding/applyBranding";

function Text(props: TextProps): React.ReactElement {
  const { label, type, weight = "bold", style } = props;
  const branding = useBranding();
  const brandedLabel = applyBranding(label, branding);

  return <label style={style} className={classNames(styles.text, styles[`${type}`], styles[`${weight}`])}>{brandedLabel}</label>;
}

export default Text;
