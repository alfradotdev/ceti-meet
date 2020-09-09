import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Tooltip from '@material-ui/core/Tooltip';
import FullScreenIcon from '@material-ui/icons/Fullscreen';
import MicIcon from '@material-ui/icons/Mic';
import MicOffIcon from '@material-ui/icons/MicOff';
import VideoIcon from '@material-ui/icons/Videocam';
import VideoOffIcon from '@material-ui/icons/VideocamOff';
import ScreenOffIcon from '@material-ui/icons/StopScreenShare';
import ScreenIcon from '@material-ui/icons/ScreenShare';
import { useIntl } from 'react-intl';
import ButtonControl from './ButtonControl';
import useMediaQuery from '@material-ui/core/useMediaQuery';

const styles = (theme) =>
	({
		controls : window.style.controlsCSS({ theme: theme, align: 'flex-start', justify: 'flex-end' })
	});

const ButtonsMe = (props) =>
{
	const {
		smallContainer,

		webcamProducer,
		webcamState,
		webcamTip,
		videoVisible,

		screenProducer,
		screenState,
		screenTip,
		screenVisible,

		micState,
		micTip,

		toggleProducerFullscreen,
		settings,
		roomClient,
		noiseVolume,
		canShareScreen,
		me,
		classes,
		hover,
		theme,
		boxSize,
		autoHideControls
	} = props;

	const intl = useIntl();

	const [
		screenShareTooltipOpen,
		screenShareTooltipSetOpen
	] = React.useState(false);

	const screenShareTooltipHandleClose = () =>
	{
		screenShareTooltipSetOpen(false);
	};

	const screenShareTooltipHandleOpen = () =>
	{
		screenShareTooltipSetOpen(true);
	};

	if (screenState === 'off' && me.screenShareInProgress && screenShareTooltipOpen)
	{
		screenShareTooltipHandleClose();
	}

	if (screenState === 'off' && me.screenShareInProgress && screenShareTooltipOpen)
	{
		screenShareTooltipHandleClose();
	}

	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	return (
		<div
			className={classnames(
				classes.controls,
				settings.hiddenControls ? 'hide' : null,
				hover ? 'hover' : null
			)}
		>
			{(!settings.buttonControlBar && !window.style.isMinContainer(boxSize) && !autoHideControls) &&
				<React.Fragment>
					<Tooltip
						title={micTip}
						placement={smallScreen ? 'top' : 'left'}
					>
						<ButtonControl
							boxSize={boxSize}
							areaLabel={intl.formatMessage({
								id             : 'device.muteAudio',
								defaultMessage : 'Mute audio'
							})}
							color={micState === 'on' ? 'default' : 'secondary'}
							disabled={!me.canSendMic || me.audioInProgress}
							onClick={() =>
							{
								if (micState === 'off')
									roomClient.updateMic({ start: true });
								else if (micState === 'on')
									roomClient.muteMic();
								else
									roomClient.unmuteMic();
							}}
							content={
								micState === 'on' ?
									<MicIcon
										color={(me.isAutoMuted && (smallContainer ? settings.voiceActivatedUnmute : true)) ? 'secondary' : 'primary'}
										style={(smallContainer && (me.isAutoMuted ? settings.voiceActivatedUnmute : true)) ? { opacity: noiseVolume } : { opacity: 1 }}
									/> :
									<MicOffIcon/>
							}
						/>
					</Tooltip>
					<Tooltip
						title={webcamTip}
						placement={smallScreen ? 'top' : 'left'}
					>
						<ButtonControl
							boxSize={boxSize}
							areaLabel={intl.formatMessage({
								id             : 'device.startVideo',
								defaultMessage : 'Start video'
							})}
							disabled={!me.canSendWebcam || me.webcamInProgress}
							color={webcamState === 'on' ? 'default' : 'secondary'}
							onClick={() =>
							{
								webcamState === 'on' ? roomClient.disableWebcam() : roomClient.updateWebcam({ start: true });
							}}
							content={webcamState === 'on' ? <VideoIcon/> : <VideoOffIcon/>}
						/>
					</Tooltip>
					{me.browser.platform !== 'mobile' &&
						<Tooltip
							title={screenTip}
							placement={smallScreen ? 'top' : 'left'}
							open={screenShareTooltipOpen}
							onClose={screenShareTooltipHandleClose}
							onOpen={screenShareTooltipHandleOpen}
						>
							<ButtonControl
								boxSize={boxSize}
								title={webcamTip}
								areaLabel={intl.formatMessage({
									id             : 'device.startScreenSharing',
									defaultMessage : 'Start screen sharing'
								})}
								color={screenState === 'on' ? 'primary' : 'default'}
								disabled={!canShareScreen || !me.canShareScreen || me.screenShareInProgress}
								onClick={() =>
								{
									if (screenState === 'off')
										roomClient.updateScreenSharing({ start: true });
									else if (screenState === 'on')
										roomClient.disableScreenSharing();
								}}
								content={(screenState === 'on' || screenState === 'unsupported') ?
									<ScreenOffIcon/> : screenState === 'off' ? <ScreenIcon/> : null}
							/>
						</Tooltip>
					}
				</React.Fragment>
			}

			{((webcamProducer || screenProducer) && !window.style.isMinContainer(boxSize) && !autoHideControls) &&
				<Tooltip
					title={screenTip}
					placement={smallScreen ? 'top' : 'left'}
				>
					<ButtonControl
						boxSize={boxSize}
						areaLabel={intl.formatMessage({
							id             : 'label.fullscreen',
							defaultMessage : 'Fullscreen'
						})}
						disabled={!videoVisible && !screenVisible}
						onClick={() =>
						{
							toggleProducerFullscreen(screenProducer ? screenProducer : webcamProducer);
						}}
						content={<FullScreenIcon/>}
					/>
				</Tooltip>
			}
		</div>
	);
};

ButtonsMe.propTypes =
	{
		smallScreen    : PropTypes.bool.isRequired,
		videoVisible   : PropTypes.bool.isRequired,
		screenVisible  : PropTypes.bool.isRequired,
		smallContainer : PropTypes.bool.isRequired,

		webcamProducer : PropTypes.object.isRequired,
		webcamSate				 : PropTypes.bool.isRequired,
		webcamTip     	: PropTypes.object.isRequired,

		screenProducer : PropTypes.object.isRequired,
		screenState			 : PropTypes.bool.isRequired,
		screenTip     	: PropTypes.object.isRequired,

		micState			 : PropTypes.bool.isRequired,
		micTip     	: PropTypes.object.isRequired,

		toggleProducerFullscreen      : PropTypes.object.isRequired,
		settings                      : PropTypes.object.isRequired,
		hover                       		: PropTypes.bool.isRequired,
		roomClient                    : PropTypes.object.isRequired,
		noiseVolume                   : PropTypes.object.isRequired,
		webcamState                   : PropTypes.bool.isRequired,
		screenShareTooltipHandleClose : PropTypes.object.isRequired,
		screenShareTooltipHandleOpen  : PropTypes.object.isRequired,
		canShareScreen                : PropTypes.object.isRequired,
		me                            : PropTypes.object.isRequired,
		classes                       : PropTypes.object.isRequired,
		theme                         : PropTypes.object.isRequired,
		boxSize                      	: PropTypes.number.isRequired,
		autoHideControls             	: PropTypes.bool
	};

export default withStyles(styles, { withTheme: true })(ButtonsMe);
