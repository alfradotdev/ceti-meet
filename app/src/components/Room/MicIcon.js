import React from 'react';
import IconButton from '@material-ui/core/IconButton';
import { useIntl } from 'react-intl';
import MicrIcon from '@material-ui/icons/Mic';
import MicOffIcon from '@material-ui/icons/MicOff';
import Fab from '@material-ui/core/Fab';
import Tooltip from '@material-ui/core/Tooltip';

export default function MicIcon(options)
{
	const intl = useIntl();

	const classes = options.classes;
	const micTip = options.micTip;
	const smallContainer = options.smallContainer;
	const micState = options.micState;
	const roomClient = options.roomClient;
	const settings = options.settings;
	const me = options.me;
	const noiseVolume = options.noiseVolume;

	return (
		<Tooltip title={micTip} placement='left'>
			{ smallContainer ?
				<div>
					<IconButton
						aria-label={intl.formatMessage({
							id             : 'device.muteAudio',
							defaultMessage : 'Mute audio'
						})}
						className={classes.smallContainer}
						disabled={!me.canSendMic || me.audioInProgress}
						color={
							micState === 'on' ?
								settings.voiceActivatedUnmute && !me.isAutoMuted ?
									'primary'
									: 'default'
								: 'secondary'}
						size='small'
						onClick={() =>
						{
							if (micState === 'off')
								roomClient.updateMic({ start: true });
							else if (micState === 'on')
								roomClient.muteMic();
							else
								roomClient.unmuteMic();
						}}
					>
						{ micState === 'on' ?
							<MicrIcon
								color={me.isAutoMuted ? 'secondary' : 'primary'}
								style={{ opacity: noiseVolume }}
							/>
							:
							<MicOffIcon />
						}
					</IconButton>
				</div>
				:
				<div>
					<Fab
						aria-label={intl.formatMessage({
							id             : 'device.muteAudio',
							defaultMessage : 'Mute audio'
						})}
						className={classes.fab}
						disabled={!me.canSendMic || me.audioInProgress}
						color={micState === 'on' ?
							settings.voiceActivatedUnmute && !me.isAutoMuted? 'primary'
								: 'default'
							: 'secondary'}
						size='large'
						onClick={() =>
						{
							if (micState === 'off')
								roomClient.updateMic({ start: true });
							else if (micState === 'on')
								roomClient.muteMic();
							else
								roomClient.unmuteMic();
						}}
					>
						{ micState === 'on' ?
							<MicrIcon
								color={me.isAutoMuted && settings.voiceActivatedUnmute ?
									'secondary' : 'primary'}
								style={me.isAutoMuted && settings.voiceActivatedUnmute ?
									{ opacity: noiseVolume }
									: { opacity: 1 }}
							/>
							:
							<MicOffIcon />
						}
					</Fab>
				</div>
			}
		</Tooltip>
	);
}