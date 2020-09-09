import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { withStyles } from '@material-ui/core/styles';
import * as appPropTypes from '../appPropTypes';
import * as roomActions from '../../actions/roomActions';
import FullScreenExitIcon from '@material-ui/icons/FullscreenExit';
import VideoView from './VideoView';
import ShareScreenTitle from './ShareScreenTitle';
import SmallVideoView from './SmallVideoView';
import Avatar from './Avatar';
import DisplayName from './DisplayName';
import { useIntl } from 'react-intl';

const styles = (theme) =>
	({
		root :
		{
			position        : 'absolute',
			top             : 0,
			left            : 0,
			height          : '100%',
			width           : '100%',
			zIndex          : 20000,
			opacity        	: 1,
			backgroundColor : 'var(--peer-bg-color)'
		},
		controls :
		{
			position       : 'absolute',
			zIndex         : 20020,
			right          : 0,
			top            : 0,
			display        : 'flex',
			flexDirection  : 'row',
			justifyContent : 'flex-start',
			alignItems     : 'center',
			padding        : theme.spacing(1)
		},
		button :
		{
			flex               : '0 0 auto',
			margin             : '0.2vmin',
			borderRadius       : 2,
			backgroundColor    : 'rgba(255, 255, 255, 0.7)',
			cursor             : 'pointer',
			transitionProperty : 'opacity, background-color',
			transitionDuration : '0.15s',
			width              : '5vmin',
			height             : '5vmin',
			opacity            : 0,
			'&.visible'        :
			{
				opacity : 1
			}
		},
		icon :
		{
			fontSize : '5vmin'
		},
		incompatibleVideo :
		{
			position       : 'absolute',
			zIndex         : 20010,
			top            : 0,
			bottom         : 0,
			left           : 0,
			right          : 0,
			display        : 'flex',
			flexDirection  : 'column',
			justifyContent : 'center',
			alignItems     : 'center',
			'& p'          :
			{
				padding       : '6px 12px',
				borderRadius  : 6,
				userSelect    : 'none',
				pointerEvents : 'none',
				fontSize      : 15,
				color         : 'rgba(255, 255, 255, 0.55)'
			}
		}
	});

const FullScreenViewProducer = (props) =>
{
	const {
		advancedMode,
		producer,
		toggleProducerFullscreen,
		toolbarsVisible,
		permanentTopBar,
		classes
	} = props;

	const intl = useIntl();

	if (!producer)
		return null;

	const producerVisible = (
		Boolean(producer) &&
		!producer.locallyPaused &&
		!producer.remotelyPaused
	);

	const isScreen = (
		Boolean(producer) && producer.source === 'screen'
	);

	const webcamProducer = window.me.webcamProducer;

	const avatarName = intl.formatMessage({
		id             : 'room.me',
		defaultMessage : 'ME'
	});

	return (
		<div className={classes.root}>
			<div className={classes.controls}>
				<div
					className={classnames(classes.button, {
						visible : toolbarsVisible || permanentTopBar
					})}
					onClick={(e) =>
					{
						e.stopPropagation();
						toggleProducerFullscreen(producer);
					}}
				>
					<FullScreenExitIcon className={classes.icon} />
				</div>
			</div>

			{!isScreen ?
				<React.Fragment>
					<VideoView
						isMe
						advancedMode={advancedMode}
						videoContain
						consumerSpatialLayers={producer ? producer.spatialLayers : null}
						consumerTemporalLayers={producer ? producer.temporalLayers : null}
						consumerCurrentSpatialLayer={
							producer ? producer.currentSpatialLayer : null
						}
						consumerCurrentTemporalLayer={
							producer ? producer.currentTemporalLayer : null
						}
						consumerPreferredSpatialLayer={
							producer ? producer.preferredSpatialLayer : null
						}
						consumerPreferredTemporalLayer={
							producer ? producer.preferredTemporalLayer : null
						}
						videoMultiLayer={producer && producer.type !== 'simple'}
						videoTrack={producer && producer.track}
						videoVisible={producerVisible}
						videoCodec={producer && producer.codec}
						videoScore={producer ? producer.score : null}
						mirrorVideo={window['mirror-me']}
					/>
				</React.Fragment>:
				<React.Fragment>
					<Avatar
						display
						smallContainer={false}
						peerData={{
							isMe	: true,
							id   : window.me.id,
							name : avatarName
						}}
						style={{
							height : document.body.clientHeight
						}}
						micState={window.me.micState}
					/>
					<DisplayName
						smallContainer={false}
						peerData={{
							isMe	: true,
							id   : window.me.id,
							name : window.me.displayName
						}}
					/>
					{webcamProducer &&
						<SmallVideoView
							isMe
							VideoView
							videoTrack={webcamProducer && webcamProducer.track}
							videoVisible
							videoCodec={webcamProducer && webcamProducer.codec}
							mirrorVideo={window['mirror-me']}
						/>
					}
				</React.Fragment>
			}
			<ShareScreenTitle
				isMe
				display={isScreen}
				displayName={'You'}
			/>
		</div>
	);
};

FullScreenViewProducer.propTypes =
{
	advancedMode             : PropTypes.bool,
	producer                 : appPropTypes.Producer,
	toggleProducerFullscreen : PropTypes.func.isRequired,
	toolbarsVisible          : PropTypes.bool,
	permanentTopBar          : PropTypes.bool,
	classes                  : PropTypes.object.isRequired
};

const mapStateToProps = (state, { id }) =>
	({
		producer        : state.producers[state.room.fullScreenProducer],
		toolbarsVisible : state.room.toolbarsVisible,
		permanentTopBar : state.settings.permanentTopBar
	});

const mapDispatchToProps = (dispatch) =>
	({
		toggleProducerFullscreen : (producer) =>
		{
			if (producer)
				dispatch(roomActions.toggleProducerFullscreen(producer.id));
		}
	});

export default connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.producers[prev.room.fullScreenProducer] ===
					next.consumers[next.room.fullScreenProducer] &&
				prev.room.toolbarsVisible === next.room.toolbarsVisible &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar
			);
		}
	}
)(withStyles(styles)(FullScreenViewProducer));
