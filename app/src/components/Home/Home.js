import React, { useState } from 'react';
import { useIntl, FormattedMessage } from 'react-intl';
import Content from './Content';

import BaseTemplate from '../General/BaseTemplate';
import { createMuiTheme } from '@material-ui/core/styles';
const theme = createMuiTheme(window.config.theme);

export default function Input(options)
{
	const intl = useIntl();

	return (
		<BaseTemplate
			content={<Content/>}
		/>
	);
}