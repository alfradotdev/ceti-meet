import React from 'react';
import Content from './JoinDialog';

import BaseTemplate from '../General/BaseTemplate';

export default function Input(options)
{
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
}