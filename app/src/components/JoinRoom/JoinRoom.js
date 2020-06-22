import React, { useState } from 'react';
import { useIntl, FormattedMessage } from 'react-intl';
import Content from './JoinDialog';

import BaseTemplate from '../General/BaseTemplate';

export default function Input(options)
{
	const intl = useIntl();

	return (
		<BaseTemplate
			content={
				<Content
					roomId={options.roomId}
				/>
			}
			id={options.roomId}
		/>
	);
};