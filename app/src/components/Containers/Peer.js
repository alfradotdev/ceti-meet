import React from 'react';
import { connect } from 'react-redux';
import { makePeerConsumerSelector } from '../Selectors';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import * as roomActions from '../../actions/roomActions';
import { FormattedMessage } from 'react-intl';
import VideoView from '../VideoContainers/VideoView';
import SmallVideoView from '../VideoContainers/SmallVideoView';
import TopLayer from '../VideoContainers/TopLayer';

const styles = (theme) =>
	({
		root :
		{
			position        			: 'relative',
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
		controls      	: window.style.controlsCSS({ theme: theme, align: 'flex-end' }),
		videoInfo      :
		{
			position        : 'absolute',
			width           : '100%',
			height          : '100%',
			backgroundColor : 'rgba(0, 0, 0, 0.3)',
			display         : 'flex',
			justifyContent  : 'center',
			alignItems      : 'flex-end',
			padding         : theme.spacing(1),
			zIndex          : 7,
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

const Peer = (props) =>
{
	const {
		advancedMode,
		peer,
		activeSpeaker,
		micConsumer,
		webcamConsumer,
		screenConsumer,
		extraVideoConsumers,
		style,
		smallContainer,
		windowConsumer,
		classes,
		noSelectOnSpeaker,
		selected,
		autoHideControls
	} = props;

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

	const rootStyle =
	{
		'margin' : 2,
		...style
	};

	window[`${peer.id }name`] = peer.displayName;
	window[`${peer.id }web-cam-consumer`] = webcamConsumer;

	const fnVideoView = (fnProvider, fnPeer, fnVideoVisible, showPeerInfo, isScreen=false) =>
	{
		return (
			<VideoView
				showQuality
				advancedMode={advancedMode}
				peer={fnPeer}
				displayName={fnPeer.displayName}
				showPeerInfo={showPeerInfo}
				consumerSpatialLayers={fnProvider ? fnProvider.spatialLayers : null}
				consumerTemporalLayers={fnProvider ? fnProvider.temporalLayers : null}
				consumerCurrentSpatialLayer={
					fnProvider ? fnProvider.currentSpatialLayer : null
				}
				consumerCurrentTemporalLayer={
					fnProvider ? fnProvider.currentTemporalLayer : null
				}
				consumerPreferredSpatialLayer={
					fnProvider ? fnProvider.preferredSpatialLayer : null
				}
				consumerPreferredTemporalLayer={
					fnProvider ? fnProvider.preferredTemporalLayer : null
				}
				videoMultiLayer={fnProvider && fnProvider.type !== 'simple'}
				videoTrack={fnProvider && fnProvider.track}
				videoVisible={fnVideoVisible}
				audioTrack={micConsumer && micConsumer.track}
				audioCodec={micConsumer && micConsumer.codec}
				videoCodec={fnProvider && fnProvider.codec}
				audioScore={micConsumer ? micConsumer.score : null}
				videoScore={fnProvider ? fnProvider.score : null}
				isScreen={isScreen}
				micConsumer={micConsumer}
				boxSize={style.width}
			/>
		);
	};

	const topLayer = (
		<TopLayer
			screenConsumer={screenConsumer}
			webcamConsumer={webcamConsumer}
			windowConsumer={windowConsumer}
			smallContainer={smallContainer}
			micConsumer={micConsumer}
			style={style}
			peerData={{
				isMe : false,
				id   : peer.id,
				name : peer.displayName
			}}
			autoHideControls={autoHideControls}
		/>
	);

	const videoPaused = (
		<div className={classes.videoInfo}>
			<p>
				<FormattedMessage
					id='room.videoPaused'
					defaultMessage='This video is paused'
				/>
			</p>
		</div>
	);

	return (
		<React.Fragment>
			<div
				className={classnames(
					classes.root,
					(activeSpeaker && !noSelectOnSpeaker && !selected) ? 'active-speaker' : null,
					(selected && !noSelectOnSpeaker) ? 'selected' : null
				)}
				style={rootStyle}
			>
				<div className={classnames(classes.viewContainer)}>
					{topLayer}
					{screenConsumer ?
						<React.Fragment>
							{fnVideoView(screenConsumer, peer, screenVisible, false, true)}
							<SmallVideoView
								isMe={false}
								VideoView
								peer={peer}
								videoTrack={webcamConsumer && webcamConsumer.track}
								videoVisible={videoVisible}
								videoCodec={webcamConsumer && webcamConsumer.codec}
								mirrorVideo={false}
							/>
						</React.Fragment>
						:
						<React.Fragment>
							{fnVideoView(webcamConsumer, peer, videoVisible, true, false)}
						</React.Fragment>
					}
				</div>
			</div>

			{ extraVideoConsumers.map((consumer) =>
			{
				return (
					<div key={consumer.id}
						className={
							classnames(
								classes.root,
								'webcam',
								activeSpeaker ? 'active-speaker' : null
							)
						}
						style={rootStyle}
					>
						<div className={classnames(classes.viewContainer)}>
							{ !videoVisible && videoPaused }
							{fnVideoView(webcamConsumer, peer, videoVisible, true)}
						</div>
					</div>
				);
			})}
		</React.Fragment>
	);
};

Peer.propTypes =
{
	advancedMode             : PropTypes.bool,
	peer                     : appPropTypes.Peer,
	micConsumer              : appPropTypes.Consumer,
	webcamConsumer           : appPropTypes.Consumer,
	screenConsumer           : appPropTypes.Consumer,
	extraVideoConsumers      : PropTypes.arrayOf(appPropTypes.Consumer),
	windowConsumer           : PropTypes.string,
	activeSpeaker            : PropTypes.bool,
	selected                	: PropTypes.bool,
	browser                  : PropTypes.object.isRequired,
	style                    : PropTypes.object,
	smallContainer           : PropTypes.bool,
	toggleConsumerFullscreen : PropTypes.func.isRequired,
	toggleConsumerWindow     : PropTypes.func.isRequired,
	classes                  : PropTypes.object.isRequired,
	noSelectOnSpeaker       	: PropTypes.bool.isRequired,
	autoHideControls	: PropTypes.bool
};

const makeMapStateToProps = (initialState, { id }) =>
{
	const getPeerConsumers = makePeerConsumerSelector();

	const mapStateToProps = (state) =>
	{
		return {
			peer           : state.peers[id],
			...getPeerConsumers(state, id),
			windowConsumer : state.room.windowConsumer,
			activeSpeaker  : id === state.room.activeSpeakerId,
			browser        : state.me.browser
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
		},
		toggleConsumerWindow : (consumer) =>
		{
			if (consumer)
				dispatch(roomActions.toggleConsumerWindow(consumer.id));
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
				prev.room.activeSpeakerId === next.room.activeSpeakerId &&
				prev.room.windowConsumer === next.room.windowConsumer &&
				prev.me.browser === next.me.browser
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Peer)));
