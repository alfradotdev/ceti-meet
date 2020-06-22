import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import { FormattedMessage, useIntl } from 'react-intl';
import Fab from '@material-ui/core/Fab';
import Tooltip from '@material-ui/core/Tooltip';
import ScreenOffIcon from '@material-ui/icons/StopScreenShare';
import ScreenIcon from '@material-ui/icons/ScreenShare';

export default function WebCam(options)
{
	const intl = useIntl();

	const classes = options.classes;
	const screenShareTooltipOpen = options.screenShareTooltipOpen;
	const screenShareTooltipHandleClose = options.screenShareTooltipHandleClose;
	const screenShareTooltipHandleOpen = options.screenShareTooltipHandleOpen;
	const screenTip = options.screenTip;
	const smallContainer = options.smallContainer;
	const roomClient = options.roomClient;

	const platform = options.platform;
	const canShareScreen = options.canShareScreen;
	const screenState = options.screenState;

	const me = options.me;

	return (
		platform !== 'mobile' &&
			<Tooltip open={screenShareTooltipOpen}
				onClose={screenShareTooltipHandleClose}
				onOpen={screenShareTooltipHandleOpen}
				title={screenTip} placement='left'
			>
				{ smallContainer ?
					<div>
						<IconButton
							aria-label={intl.formatMessage({
								id             : 'device.startScreenSharing',
								defaultMessage : 'Start screen sharing'
							})}
							className={classes.smallContainer}
							disabled={
								!canShareScreen ||
							!me.canShareScreen ||
							me.screenShareInProgress
							}
							color='primary'
							size='small'
							onClick={() =>
							{
								if (screenState === 'off')
									roomClient.updateScreenSharing({ start: true });
								else if (screenState === 'on')
									roomClient.disableScreenSharing();
							}}
						>
							{ (screenState === 'on' || screenState === 'unsupported') &&
							<ScreenOffIcon/>
							}
							{ screenState === 'off' &&
							<ScreenIcon/>
							}

						</IconButton>
					</div>
					:
					<div>
						<Fab
							aria-label={intl.formatMessage({
								id             : 'device.startScreenSharing',
								defaultMessage : 'Start screen sharing'
							})}
							className={classes.fab}
							disabled={
								!canShareScreen ||
							!me.canShareScreen ||
							me.screenShareInProgress
							}
							color={screenState === 'on' ? 'primary' : 'default'}
							size='large'
							onClick={() =>
							{
								if (screenState === 'off')
									roomClient.updateScreenSharing({ start: true });
								else if (screenState === 'on')
									roomClient.disableScreenSharing();
							}}
						>
							{ (screenState === 'on' || screenState === 'unsupported') &&
							<ScreenOffIcon/>
							}
							{ screenState === 'off' &&
							<ScreenIcon/>
							}
						</Fab>
					</div>
				}
			</Tooltip>

	);
}