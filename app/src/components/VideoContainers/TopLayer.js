import React, { useState } from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Tooltip from '@material-ui/core/Tooltip';
import VolumeUpIcon from '@material-ui/icons/VolumeUp';
import VolumeOffIcon from '@material-ui/icons/VolumeOff';
import FullScreenIcon from '@material-ui/icons/Fullscreen';
import { FormattedMessage, useIntl } from 'react-intl';
import * as appPropTypes from '../appPropTypes';
import { makePeerConsumerSelector } from '../Selectors';
import * as roomActions from '../../actions/roomActions';
import { withRoomContext } from '../../RoomContext';
import { connect } from 'react-redux';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import Avatar from './Avatar';
import DisplayName from './DisplayName';
import ButtonControl from '../Containers/ButtonControl';

const styles = (theme) =>
	({
		container       : window.style.topLayerContainer,
		participantName : window.style.participantNameStyle(),
		avatar          : window.avatar.avatarStyle,
		controls        : window.style.controlsCSS({ theme: theme, align: 'flex-start', opacity: 0, justify: 'flex-end' }),
		videoInfo       :
			{
				position        : 'absolute',
				width           : '100%',
				height          : '100%',
				backgroundColor : 'rgba(0, 0, 0, 0.1)',
				display         : 'flex',
				justifyContent  : 'center',
				alignItems      : 'flex-end',
				padding         : theme.spacing(1),
				zIndex       			: 7,
				'& p'           :
					{
						padding       : '6px 12px',
						borderRadius  : 6,
						userSelect    : 'none',
						pointerEvents : 'none',
						fontSize      : 20,
						color         : 'rgba(255, 255, 255, 0.55)'
					}
			}
	});

const TopLayer = (props) =>
{
	const {
		roomClient,
		webcamConsumer,
		screenConsumer,
		smallContainer,
		classes,
		micConsumer,
		theme,
		toggleConsumerFullscreen,
		peerData,
		style,
		autoHideControls
	} = props;

	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	const micEnabled = (
		Boolean(micConsumer) &&
		!micConsumer.locallyPaused &&
		!micConsumer.remotelyPaused
	);

	const micLocalePaused = (
		Boolean(micConsumer) && micConsumer.locallyPaused && !micConsumer.remotelyPaused
	);

	const videoVisible = (
		Boolean(webcamConsumer) &&
		!webcamConsumer.locallyPaused &&
		!webcamConsumer.remotelyPaused
	);

	const screenVisible = (
		Boolean(screenConsumer) &&
		!screenConsumer.locallyPaused &&
		!screenConsumer.remotelyPaused
	);

	const VideoAndScreenPaused = (
		(Boolean(screenConsumer) && !screenVisible) || (!screenConsumer && (Boolean(webcamConsumer) && !videoVisible))
	);

	const intl = useIntl();

	const [ hover, setHover ] = useState(false);

	let touchTimeout = null;

	return (
		<React.Fragment>
			<div
				className={
					classnames(
						classes.container,
						hover ? 'hover' : null,
						smallContainer ? 'smallContainer' : null
					)
				}
				onMouseOver={() => setHover(true)}
				onMouseOut={() => setHover(false)}
				onTouchStart={() =>
				{
					if (touchTimeout)
						clearTimeout(touchTimeout);

					setHover(true);
				}}
				onTouchEnd={() =>
				{
					if (touchTimeout)
						clearTimeout(touchTimeout);

					touchTimeout = setTimeout(() =>
					{
						setHover(false);
					}, 2000);
				}}
			>
				{(VideoAndScreenPaused && !window.style.isMinContainer(style.width)) &&
					<div className={classes.videoInfo}>
						<p>
							<FormattedMessage
								id='room.videoPaused'
								defaultMessage='This video is paused'
							/>
						</p>
					</div>
				}

				<Avatar
					display={(!webcamConsumer && !screenConsumer) || VideoAndScreenPaused}
					hover={hover}
					smallContainer={smallContainer}
					style={style}
					peerData={peerData}
					micState={micEnabled ? 'on' : 'of'}
				/>

				<DisplayName
					smallContainer={smallContainer}
					hover={hover}
					style={style}
					peerData={peerData}
				/>
				{(!window.style.isMinContainer(style.width) && !autoHideControls) &&
					<div className={classnames(classes.controls, hover ? 'hover' : null)}>
						<Tooltip
							title={intl.formatMessage({
								id             : 'device.muteAudio',
								defaultMessage : 'Mute audio'
							})}
							placement={smallScreen ? 'top' : 'left'}
						>
							<ButtonControl
								boxSize={style.width}
								ariaLabel={intl.formatMessage({
									id             : 'device.muteAudio',
									defaultMessage : 'Mute audio'
								})}
								color={micLocalePaused ? 'yellow' : !micEnabled ? 'secondary' : 'default'}
								disabled={!micConsumer}
								onClick={() =>
								{
									roomClient.modifyPeerConsumer(peerData.id, 'mic', micEnabled);
								}}
								content={micEnabled ? <VolumeUpIcon/> : <VolumeOffIcon/>}
							/>
						</Tooltip>

						{(webcamConsumer || screenConsumer) &&
							<Tooltip
								title={intl.formatMessage({
									id             : 'label.fullscreen',
									defaultMessage : 'Fullscreen'
								})}
								placement={smallScreen ? 'top' : 'left'}
							>
								<ButtonControl
									boxSize={style.width}
									ariaLabel={intl.formatMessage({
										id             : 'label.fullscreen',
										defaultMessage : 'Fullscreen'
									})}
									disabled={!videoVisible && !screenVisible}
									onClick={() =>
									{
										toggleConsumerFullscreen(screenConsumer ? screenConsumer : webcamConsumer);
									}}
									content={<FullScreenIcon/>}
								/>
							</Tooltip>
						}
					</div>
				}
			</div>
		</React.Fragment>
	);
};

TopLayer.propTypes =
	{
		roomClient               : PropTypes.any.isRequired,
		micConsumer              : appPropTypes.Consumer,
		webcamConsumer           : appPropTypes.Consumer,
		screenConsumer           : appPropTypes.Consumer,
		windowConsumer           : PropTypes.string,
		parent                		 : PropTypes.string,
		smallContainer           : PropTypes.bool,
		toggleConsumerFullscreen : PropTypes.func.isRequired,
		classes                  : PropTypes.object.isRequired,
		theme                    : PropTypes.object.isRequired,
		style                    : PropTypes.object.isRequired,
		peerData                	: PropTypes.object.isRequired,
		autoHideControls        	: PropTypes.bool.isRequired
	};

const makeMapStateToProps = (initialState, { id }) =>
{
	const getPeerConsumers = makePeerConsumerSelector();

	const mapStateToProps = (state) =>
	{
		return {
			...getPeerConsumers(state, id),
			activeSpeaker : id === state.room.activeSpeakerId
		};
	};

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
{
	return {
		toggleConsumerFullscreen : (consumer) =>
		{
			if (consumer)
				dispatch(roomActions.toggleConsumerFullscreen(consumer.id));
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
				prev.peers === next.peers &&
				prev.consumers === next.consumers &&
				prev.room.activeSpeakerId === next.room.activeSpeakerId
			);
		}
	}
)(withStyles(styles, { withTheme: true })(TopLayer)));