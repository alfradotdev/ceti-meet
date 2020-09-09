import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { meProducersSelector } from '../Selectors';
import { withStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import classnames from 'classnames';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { useIntl } from 'react-intl';
import Tooltip from '@material-ui/core/Tooltip';
import MicIcon from '@material-ui/icons/Mic';
import MicOffIcon from '@material-ui/icons/MicOff';
import VideoIcon from '@material-ui/icons/Videocam';
import VideoOffIcon from '@material-ui/icons/VideocamOff';
import ScreenIcon from '@material-ui/icons/ScreenShare';
import ScreenOffIcon from '@material-ui/icons/StopScreenShare';
import ButtonControl from '../Containers/ButtonControl';
import FlipCameraIosIcon from '@material-ui/icons/FlipCameraIos';
import Footer from '../General/Footer';

const styles = (theme) =>
	({
		root :
		{
			position                     : 'fixed',
			display                      : 'flex',
			zIndex                       : '21',
			[theme.breakpoints.up('md')] :
			{
				top            : '50%',
				transform      : 'translate(0%, -50%)',
				flexDirection  : 'column',
				justifyContent : 'center',
				alignItems     : 'center',
				left           : theme.spacing(1)
			},
			[theme.breakpoints.down('sm')] :
			{
				flexDirection : 'row',
				bottom        : theme.spacing(1),
				left          : '50%',
				transform     : 'translate(-50%, -0%)'
			}
		},
		show :
		{
			opacity    : 1,
			transition : 'opacity .5s'
		},
		hide :
		{
			opacity    : 0,
			transition : 'opacity .5s'
		},
		move :
		{
			left                           : '30vw',
			top                            : '50%',
			transform                      : 'translate(0%, -50%)',
			flexDirection                  : 'column',
			justifyContent                 : 'center',
			alignItems                     : 'center',
			[theme.breakpoints.down('lg')] :
			{
				left : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				left : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				left : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				left : '90vw'
			}
		},
		panelLeft : {
			position : 'absolute',
			left     : theme.spacing(1)
		},
		panelRight : {
			position : 'absolute',
			right    : theme.spacing(1)
		}
	});

const ButtonControlBar = (props) =>
{
	const intl = useIntl();

	const {
		roomClient,
		toolbarsVisible,
		hiddenControls,
		drawerOverlayed,
		toolAreaOpen,
		me,
		micProducer,
		webcamProducer,
		screenProducer,
		classes,
		theme,
		settings,
		visible
	} = props;

	let micState;

	let micTip;

	if (!me.canSendMic)
	{
		micState = 'unsupported';
		micTip = intl.formatMessage({
			id             : 'device.audioUnsupported',
			defaultMessage : 'Audio unsupported'
		});
	}
	else if (!micProducer)
	{
		micState = 'off';
		micTip = intl.formatMessage({
			id             : 'device.activateAudio',
			defaultMessage : 'Activate audio'
		});
	}
	else if (!micProducer.locallyPaused && !micProducer.remotelyPaused)
	{
		micState = 'on';
		micTip = intl.formatMessage({
			id             : 'device.muteAudio',
			defaultMessage : 'Mute audio'
		});
	}
	else
	{
		micState = 'muted';
		micTip = intl.formatMessage({
			id             : 'device.unMuteAudio',
			defaultMessage : 'Unmute audio'
		});
	}

	let webcamState;

	let webcamTip;

	if (!me.canSendWebcam)
	{
		webcamState = 'unsupported';
		webcamTip = intl.formatMessage({
			id             : 'device.videoUnsupported',
			defaultMessage : 'Video unsupported'
		});
	}
	else if (webcamProducer)
	{
		webcamState = 'on';
		webcamTip = intl.formatMessage({
			id             : 'device.stopVideo',
			defaultMessage : 'Stop video'
		});
	}
	else
	{
		webcamState = 'off';
		webcamTip = intl.formatMessage({
			id             : 'device.startVideo',
			defaultMessage : 'Start video'
		});
	}

	let screenState;

	let screenTip;

	const switchCameraTooltip = intl.formatMessage({
		id             : 'room.switchCamera',
		defaultMessage : 'Switch Camera'
	});

	let webcams;

	if (me.webcamDevices)
		webcams = Object.values(me.webcamDevices);
	else
		webcams = [];

	if (!me.canShareScreen)
	{
		screenState = 'unsupported';
		screenTip = intl.formatMessage({
			id             : 'device.screenSharingUnsupported',
			defaultMessage : 'Screen sharing not supported'
		});
	}
	else if (screenProducer)
	{
		screenState = 'on';
		screenTip = intl.formatMessage({
			id             : 'device.stopScreenSharing',
			defaultMessage : 'Stop screen sharing'
		});
	}
	else
	{
		screenState = 'off';
		screenTip = intl.formatMessage({
			id             : 'device.startScreenSharing',
			defaultMessage : 'Start screen sharing'
		});
	}

	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	return (
		<React.Fragment>
			{(visible || window.boxWidth <= 210) &&
				<div
					className={
						classnames(
							classes.root,
							hiddenControls ?
								(toolbarsVisible ? classes.show : classes.hide) :
								classes.show,
							toolAreaOpen &&
							(me.browser.platform !== 'mobile' && !drawerOverlayed) ?
								classes.move : null
						)
					}
				>
					<Tooltip title={micTip} placement={smallScreen ? 'top' : 'right'}>
						<ButtonControl
							ariaLabel={micTip}
							disabled={!me.canSendMic || me.audioInProgress}
							color={micState === 'on' ? 'default' : 'secondary'}
							onClick={() =>
							{
								if (micState === 'off')
									roomClient.updateMic({ start: true });
								else if (micState === 'on')
									roomClient.muteMic();
								else
									roomClient.unmuteMic();
							}}
							content={micState === 'on' ? <MicIcon/> : <MicOffIcon/>}
							type={'fab'}
						/>
					</Tooltip>
					<Tooltip title={webcamTip} placement={smallScreen ? 'top' : 'right'}>
						<ButtonControl
							ariaLabel={webcamTip}
							disabled={!me.canSendWebcam || me.webcamInProgress}
							color={webcamState === 'on' ? 'default' : 'secondary'}
							onClick={() =>
							{
								webcamState === 'on' ?
									roomClient.disableWebcam() :
									roomClient.updateWebcam({ start: true });
							}}
							content={webcamState === 'on' ? <VideoIcon/> : <VideoOffIcon/>}
							type={'fab'}
						/>
					</Tooltip>
					{webcams.length > 1 &&
					<Tooltip title={switchCameraTooltip}>
						<ButtonControl
							areaLabel={switchCameraTooltip}
							color='default'
							disabled={webcams.length <= 1 || webcamState !== 'on'}
							onClick={() =>
							{
								if (webcams.length === 0) return;

								roomClient.updateWebcam({
									restart     : true,
									newDeviceId : webcams[webcams[0].deviceId === settings.selectedWebcam ? 1 : 0].deviceId
								});
							}}
							type={'fab'}
							content={<FlipCameraIosIcon/>}
						/>
					</Tooltip>
					}
					{me.browser.platform !== 'mobile' &&
					<Tooltip title={screenTip} placement={smallScreen ? 'top' : 'right'}>
						<ButtonControl
							ariaLabel={intl.formatMessage({
								id             : 'device.startScreenSharing',
								defaultMessage : 'Start screen sharing'
							})}
							disabled={!me.canShareScreen || me.screenShareInProgress}
							color={screenState === 'on' ? 'primary' : 'default'}
							size={smallScreen ? 'large' : 'medium'}
							onClick={() =>
							{
								if (screenState === 'off')
									roomClient.updateScreenSharing({ start: true });
								else if (screenState === 'on')
									roomClient.disableScreenSharing();
							}}
							content={
								<React.Fragment>
									{screenState === 'on' || screenState === 'unsupported' ? <ScreenOffIcon/> : null}
									{screenState === 'off' ? <ScreenIcon/> : null}
								</React.Fragment>
							}
							type={'fab'}
						/>
					</Tooltip>
					}
				</div>
			}
			<Footer
				baseclasses={{
					hiddenControls : hiddenControls ? (toolbarsVisible ? classes.show : classes.hide) : classes.show,
					toolAreaOpen   : toolAreaOpen && (me.browser.platform !== 'mobile' && !drawerOverlayed) ? classes.move : null
				}}
			/>
		</React.Fragment>
	);
};

ButtonControlBar.propTypes =
{
	roomClient      : PropTypes.any.isRequired,
	toolbarsVisible : PropTypes.bool.isRequired,
	hiddenControls  : PropTypes.bool.isRequired,
	drawerOverlayed : PropTypes.bool.isRequired,
	toolAreaOpen    : PropTypes.bool.isRequired,
	me              : appPropTypes.Me.isRequired,
	micProducer     : appPropTypes.Producer,
	webcamProducer  : appPropTypes.Producer,
	screenProducer  : appPropTypes.Producer,
	classes         : PropTypes.object.isRequired,
	theme           : PropTypes.object.isRequired,
	settings        : PropTypes.object.isRequired,
	visible      			: PropTypes.bool.isRequired
};

const mapStateToProps = (state) =>
	({
		settings        : state.settings,
		toolbarsVisible : state.room.toolbarsVisible,
		hiddenControls  : state.settings.hiddenControls,
		drawerOverlayed : state.settings.drawerOverlayed,
		toolAreaOpen    : state.toolarea.toolAreaOpen,
		...meProducersSelector(state),
		me              : state.me
	});

export default withRoomContext(connect(
	mapStateToProps,
	null,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.toolbarsVisible === next.room.toolbarsVisible &&
				prev.settings.hiddenControls === next.settings.hiddenControls &&
				prev.settings.drawerOverlayed === next.settings.drawerOverlayed &&
				prev.toolarea.toolAreaOpen === next.toolarea.toolAreaOpen &&
				prev.producers === next.producers &&
				prev.me === next.me
			);
		}
	}
)(withStyles(styles, { withTheme: true })(ButtonControlBar)));