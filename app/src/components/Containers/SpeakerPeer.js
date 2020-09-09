import React from 'react';
import { connect } from 'react-redux';
import { makePeerConsumerSelector } from '../Selectors';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import * as appPropTypes from '../appPropTypes';
import { withStyles } from '@material-ui/core/styles';
import VideoView from '../VideoContainers/VideoView';
import TopLayer from '../VideoContainers/TopLayer';
import SmallVideoView from '../VideoContainers/SmallVideoView';

const styles = () =>
	({
		root :
		{
			position        			: 'relative',
			flex               : '0 0 auto',
			boxShadow          : 'var(--peer-shadow)',
			border             : 'var(--peer-border)',
			touchAction        : 'none',
			backgroundColor    : 'var(--peer-bg-color)',
			backgroundImage    : 'var(--peer-empty-avatar)',
			backgroundPosition : 'bottom',
			backgroundSize     : 'auto 85%',
			backgroundRepeat   : 'no-repeat',
			'&.webcam'         :
			{
				order : 2
			},
			'&.screen' :
			{
				order : 1
			}
		},
		viewContainer : window.style.viewContainer
	});

const SpeakerPeer = (props) =>
{
	const {
		advancedMode,
		peer,
		micConsumer,
		webcamConsumer,
		screenConsumer,
		spacing,
		style,
		classes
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

	const spacingStyle =
	{
		'margin' : spacing,
		...style
	};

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

	return (
		<React.Fragment>
			<div
				className={
					classnames(
						classes.root,
						'webcam'
					)
				}
				style={spacingStyle}
			>
				<div className={classnames(classes.viewContainer)}>
					<TopLayer
						screenConsumer={screenConsumer}
						webcamConsumer={webcamConsumer}
						micConsumer={micConsumer}
						style={style}
						peerData={{
							isMe : false,
							id   : peer.id,
							name : peer.displayName
						}}
						autoHideControls={false}
					/>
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
		</React.Fragment>
	);
};

SpeakerPeer.propTypes =
{
	advancedMode   : PropTypes.bool,
	peer           : appPropTypes.Peer,
	micConsumer    : appPropTypes.Consumer,
	webcamConsumer : appPropTypes.Consumer,
	screenConsumer : appPropTypes.Consumer,
	spacing        : PropTypes.number,
	style          : PropTypes.object,
	classes        : PropTypes.object.isRequired
};

const mapStateToProps = (state, { id }) =>
{
	const getPeerConsumers = makePeerConsumerSelector();

	return {
		peer : state.peers[id],
		...getPeerConsumers(state, id)
	};
};

export default connect(
	mapStateToProps,
	null,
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
)(withStyles(styles, { withTheme: true })(SpeakerPeer));
