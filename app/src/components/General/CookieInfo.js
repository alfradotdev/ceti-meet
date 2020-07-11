import React from 'react';

import CookieConsent from 'react-cookie-consent';
import isElectron from 'is-electron';
import { useIntl, FormattedMessage } from 'react-intl';

export default function CookieInfo(options)
{
	const intl = useIntl();

	return (
		<div
			style={{ bottom: '30px' }}
		>
			{ !isElectron() &&
			<CookieConsent buttonText={intl.formatMessage({
				id             : 'room.consentUnderstand',
				defaultMessage : 'I understand'
			})}
			>
				<FormattedMessage
					id='room.cookieConsent'
					defaultMessage='This website uses cookies to enhance the user experience'
				/>
			</CookieConsent>
			}
		</div>
	);
}