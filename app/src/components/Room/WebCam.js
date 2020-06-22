import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import { FormattedMessage, useIntl } from 'react-intl';
import Fab from '@material-ui/core/Fab';
import Tooltip from '@material-ui/core/Tooltip';
import VideoIcon from '@material-ui/icons/Videocam';
import VideoOffIcon from '@material-ui/icons/VideocamOff';

export default function WebCam(options)
{
	const intl = useIntl();

	const classes = options.classes;
	const webcamTip = options.webcamTip;
	const smallContainer = options.smallContainer;
	const webcamState = options.webcamState;
	const roomClient = options.roomClient;
	const me = options.me;

	return (
		<Tooltip title={webcamTip} placement='left'>
			{ smallContainer ?
				<div>
					<IconButton
						aria-label={intl.formatMessage({
							id             : 'device.startVideo',
							defaultMessage : 'Start video'
						})}
						className={classes.smallContainer}
						disabled={!me.canSendWebcam || me.webcamInProgress}
						color={webcamState === 'on' ? 'primary' : 'secondary'}
						size='small'
						onClick={() =>
						{
							webcamState === 'on' ?
								roomClient.disableWebcam() :
								roomClient.updateWebcam({ start: true });
						}}
					>
						{ webcamState === 'on' ?
							<VideoIcon />
							:
							<VideoOffIcon />
						}
					</IconButton>
				</div>
				:
				<div>
					<Fab
						aria-label={intl.formatMessage({
							id             : 'device.startVideo',
							defaultMessage : 'Start video'
						})}
						className={classes.fab}
						disabled={!me.canSendWebcam || me.webcamInProgress}
						color={webcamState === 'on' ? 'default' : 'secondary'}
						size='large'
						onClick={() =>
						{
							webcamState === 'on' ?
								roomClient.disableWebcam() :
								roomClient.updateWebcam({ start: true });
						}}
					>
						{ webcamState === 'on' ?
							<VideoIcon />
							:
							<VideoOffIcon />
						}
					</Fab>
				</div>
			}
		</Tooltip>
	);
}