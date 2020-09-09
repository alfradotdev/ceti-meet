import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import {
	meProducersSelector,
	makePermissionSelector
} from '../Selectors';
import { permissions } from '../../permissions';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import * as appPropTypes from '../appPropTypes';
import { useIntl, FormattedMessage } from 'react-intl';
import VideoView from '../VideoContainers/VideoView';
import SmallVideoView from '../VideoContainers/SmallVideoView';
import ExtraVideo from '../VideoContainers/ExtraVideo';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import * as roomActions from '../../actions/roomActions';
import Avatar from '../VideoContainers/Avatar';
import DisplayName from '../VideoContainers/DisplayName';
import ButtonsMe from './ButtonsMe';
import ShareScreenTitle from '../VideoContainers/ShareScreenTitle';

const styles = (theme) =>
	({
		root :
			{
				position         		: 'relative',
				flex               : '0 0 auto',
				boxShadow          : 'var(--peer-shadow)',
				border             : 'var(--peer-border)',
				borderRadius     		: 2,
				backgroundColor    : 'var(--peer-bg-color)',
				backgroundPosition : 'bottom',
				backgroundSize     : 'auto 85%',
				backgroundRepeat   : 'no-repeat',
				'&.hover'          :
					{
						boxShadow : '0px 1px 3px rgba(0, 0, 0, 0.05) inset, 0px 0px 8px rgba(82, 168, 236, 0.9)'
					},
				'&.active-speaker' :
					{
						// transition  : 'filter .2s',
						// filter      : 'grayscale(0)',
						border : 'var(--active-speaker-border-color) !important'
					},
				'&.selected' :
					{
						border : 'var(--selected-peer-border-color) !important'
					},
				'&:not(.active-speaker):not(.screen)' :
					{
						// transition : 'filter 10s',
						// filter     : 'grayscale(0.75)'
					}
			},
		fab :
			{
				margin        : theme.spacing(1),
				pointerEvents : 'auto'
			},
		smallContainer : window.style.smallContainer,
		viewContainer  : window.style.viewContainer,
		meTagContainer :
			{
				flex               : '0 0 auto',
				position          	: 'absolute',
				borderRadius      	: '2',
				backgroundPosition : 'bottom',
				backgroundSize     : 'auto 85%',
				backgroundRepeat   : 'no-repeat',
				height           		: '100%',
				width            		: '100%',
				zIndex             : 6,
				opacity            : 0,
				transition         : 'opacity 0.1s ease-in-out',
				'&.hover'          :
				{
					backgroundColor : '#051829',
					opacity         : 0.7
				}
			},
		meTag :
			{
				position   : 'absolute',
				float      : 'left',
				top        : '50%',
				left       : '50%',
				transform  : 'translate(-50%, -50%)',
				color      : 'rgba(255, 255, 255, 0.5)',
				fontSize   : '6em',
				margin     : 0,
				opacity    : 0,
				transition : 'opacity 0.1s ease-in-out',
				'&.hover'  :
					{
						opacity : 1
					},
				'&.smallContainer' :
					{
						fontSize : '2em'
					}
			},
		ptt :
			{
				position        : 'absolute',
				float           : 'left',
				top             : '25%',
				left            : '50%',
				transform       : 'translate(-50%, 0%)',
				color           : 'rgba(255, 255, 255, 0.7)',
				fontSize        : '1.3em',
				backgroundColor : 'rgba(245, 0, 87, 0.70)',
				margin          : '4px',
				padding         : theme.spacing(2),
				zIndex          : 1200,
				borderRadius    : '20px',
				textAlign       : 'center',
				opacity         : 0,
				transition      : 'opacity 1s ease',
				pointerEvents   : 'none',
				'&.enabled'     :
					{
						transition : 'opacity 0.1s',
						opacity    : 1
					}
			}
	});

const Me = (props) =>
{
	const [ hover, setHover ] = useState(false);

	const intl = useIntl();

	let touchTimeout = null;

	const {
		roomClient,
		me,
		settings,
		activeSpeaker,
		style,
		smallContainer,
		advancedMode,
		micProducer,
		webcamProducer,
		screenProducer,
		extraVideoProducers,
		canShareScreen,
		transports,
		noiseVolume,
		classes,
		theme,
		toggleProducerFullscreen,
		noSelectOnSpeaker,
		selected,
		autoHideControls
	} = props;

	window['me'] = me;

	useEffect(() =>
	{
		let poll;

		const interval = 1000;

		if (advancedMode)
		{
			poll = setInterval(() => roomClient.getTransportStats(), interval);
		}

		return () => clearInterval(poll);
	}, [ roomClient, advancedMode ]);

	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	const videoVisible = (
		Boolean(webcamProducer) &&
		!webcamProducer.locallyPaused &&
		!webcamProducer.remotelyPaused
	);

	const screenVisible = (
		Boolean(screenProducer) &&
		!screenProducer.locallyPaused &&
		!screenProducer.remotelyPaused
	);

	const spacingStyle =
	{
		'margin' : 2,
		...style
	};

	let audioScore = null;

	if (micProducer && micProducer.score)
	{
		audioScore =
			micProducer.score.reduce(
				(prev, curr) =>
					(prev.score < curr.score ? prev : curr)
			);
	}

	let videoScore = null;

	if (webcamProducer && webcamProducer.score)
	{
		videoScore =
			webcamProducer.score.reduce(
				(prev, curr) =>
					(prev.score < curr.score ? prev : curr)
			);
	}

	let webcams;

	if (me.webcamDevices)
		webcams = Object.values(me.webcamDevices);
	else
		webcams = [];

	let mirror = false;

	let currentCam = null;

	let currentCamIndex = 0;

	for (let i = 0; i < webcams.length; i++)
	{
		if (webcams[i].deviceId === settings.selectedWebcam)
		{
			currentCamIndex = i;
			currentCam = webcams[i];
		}
	}

	let micTip;

	let micState;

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

	let screenState;

	let screenTip;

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

	const avatarName = intl.formatMessage({
		id             : 'room.me',
		defaultMessage : 'ME'
	});

	const types = currentCam != null ? currentCam.label.split(' ') : [];

	mirror = types.includes('back') || currentCamIndex === 1;

	window['mirror-me'] = mirror;
	window.me.micState = micState;
	window.me.webcamProducer = webcamProducer;
	window.me.displayName = settings.displayName;

	const buttons = (
		<ButtonsMe
			smallScreen={smallScreen}
			videoVisible={videoVisible}
			screenVisible={screenVisible}
			smallContainer={smallContainer}
			webcamProducer={webcamProducer}

			webcamState={webcamState}
			webcamTip={webcamTip}

			micState={micState}
			micTip={micTip}

			screenState={screenState}
			screenTip={screenTip}

			screenProducer={screenProducer}
			toggleProducerFullscreen={toggleProducerFullscreen}
			settings={settings}
			roomClient={roomClient}
			noiseVolume={noiseVolume}
			canShareScreen={canShareScreen}
			me={me}
			hover={hover}
			boxSize={style.width}
			autoHideControls={autoHideControls}
		/>
	);

	const avatarDisplay = (
		<React.Fragment>
			<Avatar
				display={!webcamProducer || screenProducer}
				hover={hover}
				smallContainer={smallContainer}
				style={style}
				peerData={{
					isMe : true,
					id   : me.id,
					name : avatarName
				}}
				micState={micState}
			/>
			<DisplayName
				smallContainer={smallContainer}
				hover={hover}
				style={style}
				peerData={{
					isMe : true,
					id   : me.id,
					name : settings.displayName
				}}
			/>
		</React.Fragment>
	);

	const onTouchStart = () =>
	{
		if (touchTimeout)
			clearTimeout(touchTimeout);

		setHover(true);
	};

	const onTouchEnd = () =>
	{
		if (touchTimeout)
			clearTimeout(touchTimeout);

		touchTimeout = setTimeout(() =>
		{
			setHover(false);
		}, 2000);
	};

	return (
		<React.Fragment>
			<div
				className={
					classnames(
						classes.root,
						(activeSpeaker && !noSelectOnSpeaker && !selected) ? 'active-speaker' : null,
						(selected && !noSelectOnSpeaker) ? 'selected' : null
					)
				}
				onMouseOver={() => setHover(true)}
				onMouseOut={() => setHover(false)}
				onTouchStart={onTouchStart}
				onTouchEnd={onTouchEnd}
				style={spacingStyle}
			>
				<div className={classes.viewContainer}>
					{avatarDisplay}
					{buttons}
					{screenProducer ?
						<React.Fragment>
							<ShareScreenTitle
								isMe
								display
								displayName={'You'}
							/>
							<SmallVideoView
								isMe
								VideoView
								videoTrack={webcamProducer && webcamProducer.track}
								videoVisible={videoVisible}
								videoCodec={webcamProducer && webcamProducer.codec}
								mirrorVideo={mirror}
							/>
						</React.Fragment>
						:
						<React.Fragment>
							{(me.browser.platform !== 'mobile' && !smallContainer && !window.style.isMinContainer(style.width)) &&
								<div className={classnames(
									classes.ptt,
									(micState === 'muted' && me.isSpeaking) ? 'enabled' : null
								)}
								>
									<FormattedMessage
										id='me.mutedPTT'
										defaultMessage='You are muted, hold down SPACE-BAR to talk'
									/>
								</div>
							}
							<VideoView
								isMe
								VideoView
								advancedMode={advancedMode}
								peer={me}
								displayName={settings.displayName}
								showPeerInfo
								videoTrack={webcamProducer && webcamProducer.track}
								videoVisible={videoVisible}
								audioCodec={micProducer && micProducer.codec}
								videoCodec={webcamProducer && webcamProducer.codec}
								netInfo={transports && transports}
								audioScore={audioScore}
								videoScore={videoScore}
								showQuality
								onChangeDisplayName={(displayName) =>
								{
									roomClient.changeDisplayName(displayName);
								}}
								mirrorVideo={mirror}
								boxSize={style.width}
							/>
						</React.Fragment>
					}
				</div>
			</div>

			{ extraVideoProducers.map((producer) =>
			{
				return (
					<ExtraVideo
						options={{
							producer       : producer,
							hover          : hover,
							activeSpeaker  : activeSpeaker,
							setHover       : setHover(),
							spacingStyle   : spacingStyle,
							classes        : classes,
							style          : style,
							smallContainer : smallContainer,
							settings       : settings,
							webcamTip      : webcamTip,
							roomClient     : roomClient,
							advancedMode   : advancedMode,
							me             : me,
							videoVisible   : videoVisible,
							mirror         : mirror
						}}
					/>
				);
			})}
		</React.Fragment>
	);
};

Me.propTypes =
	{
		roomClient               : PropTypes.any.isRequired,
		advancedMode             : PropTypes.bool,
		me                       : appPropTypes.Me.isRequired,
		settings                 : PropTypes.object,
		activeSpeaker            : PropTypes.bool,
		selected                	: PropTypes.bool,
		micProducer              : appPropTypes.Producer,
		webcamProducer           : appPropTypes.Producer,
		screenProducer           : appPropTypes.Producer,
		extraVideoProducers      : PropTypes.arrayOf(appPropTypes.Producer),
		style                    : PropTypes.object,
		smallContainer           : PropTypes.bool,
		canShareScreen           : PropTypes.bool.isRequired,
		noiseVolume              : PropTypes.number,
		classes                  : PropTypes.object.isRequired,
		theme                    : PropTypes.object.isRequired,
		transports               : PropTypes.object.isRequired,
		toggleProducerFullscreen : PropTypes.func.isRequired,
		noSelectOnSpeaker       	: PropTypes.bool.isRequired,
		autoHideControls         : PropTypes.bool
	};

const makeMapStateToProps = () =>
{
	const hasPermission = makePermissionSelector(permissions.SHARE_SCREEN);

	const mapStateToProps = (state) =>
	{
		let volume;

		// noiseVolume under threshold
		if (state.peerVolumes[state.me.id] < state.settings.noiseThreshold)
		{
			// noiseVolume mapped to range 0.5 ... 1 (threshold switch)
			volume = 1 + ((Math.abs(state.peerVolumes[state.me.id] -
				state.settings.noiseThreshold) / (-120 -
				state.settings.noiseThreshold)));
		}
		// noiseVolume over threshold: no noise but voice
		else { volume = 0; }

		return {
			me             : state.me,
			...meProducersSelector(state),
			settings       : state.settings,
			activeSpeaker  : state.me.id === state.room.activeSpeakerId,
			canShareScreen : hasPermission(state),
			transports     : state.transports,
			noiseVolume    : volume
		};
	};

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
{
	return {
		toggleProducerFullscreen : (producer) =>
		{
			if (producer)
				dispatch(roomActions.toggleProducerFullscreen(producer.id));
		},
		toggleProducerWindow : (producer) =>
		{
			if (producer)
				dispatch(roomActions.toggleProducerWindow(producer.id));
		}
	};
};

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.me === next.me &&
				Math.round(prev.peerVolumes[prev.me.id]) ===
				Math.round(next.peerVolumes[next.me.id]) &&
				prev.peers === next.peers &&
				prev.producers === next.producers &&
				prev.settings === next.settings &&
				prev.transports === next.transports
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Me)));
