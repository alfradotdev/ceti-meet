import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { withStyles } from '@material-ui/core/styles';
import Logger from '../../Logger';

const logger = new Logger('VideoView');

const styles = () =>
	({
		root :
		{
			right      : '1%',
			width      : '20%',
			bottom     : '1%',
			height     : 0,
			display    : 'block',
			overflow   : 'hidden',
			position   : 'absolute',
			paddingTop : '15%'
		},

		video :
		{
			position           : 'absolute',
			right             	:	0,
			bottom            	:	0,
			maxHeight          : '150px',
			maxWidth           : '200px',
			border             : '1.5px solid rgba(213, 213, 213, 0.7)',
			borderRadius    			: '5px',
			flex               : '100 100 auto',
			height             : '100%',
			width              : '100%',
			objectFit          : 'cover',
			userSelect         : 'none',
			transitionProperty : 'opacity',
			transitionDuration : '.15s',
			backgroundColor    : 'var(--peer-video-bg-color)',
			'&.isMe'           :
			{
				transform : 'scaleX(-1)'
			},
			'&.isMirror' :
			{
				transform : 'scaleX(1) !important'
			},
			'&.hidden' :
			{
				opacity            : 0,
				transitionDuration : '0s'
			},
			'&.loading' :
			{
				filter : 'blur(5px)'
			},
			'&.contain' :
			{
				objectFit       : 'contain',
				backgroundColor : 'rgba(0, 0, 0, 1)'
			}
		}
	});

class SmallVideoView extends React.PureComponent
{
	constructor(props)
	{
		super(props);

		this.state =
		{
			videoWidth  : null,
			videoHeight : null
		};

		// Latest received video track.
		// @type {MediaStreamTrack}
		this._videoTrack = null;

		// Periodic timer for showing video resolution.
		this._videoResolutionTimer = null;
	}

	render()
	{
		const {
			isMe,
			isScreen,
			videoContain,
			videoVisible,
			children,
			classes,
			mirrorVideo
		} = this.props;

		return (
			<div className={classes.root}>
				<video
					ref='videoElement'
					className={classnames(classes.video, {
						hidden     : !videoVisible,
						'isMe'     : isMe && !isScreen,
						'isMirror' : isMe && mirrorVideo,
						contain    : videoContain
					})}
					autoPlay
					playsInline
					muted
					controls={false}
					mirrorVideo={isMe && mirrorVideo}
				/>

				<audio
					style={{ display: 'none' }}
					ref='audioElement'
					autoPlay
					playsInline
					muted={isMe}
					controls={false}
				/>

				{children}
			</div>
		);
	}

	componentDidMount()
	{
		const { videoTrack } = this.props;

		this._setTracks(videoTrack);
	}

	componentWillUnmount()
	{
		clearInterval(this._videoResolutionTimer);

		const { videoElement } = this.refs;

		if (videoElement)
		{
			videoElement.oncanplay = null;
			videoElement.onplay = null;
			videoElement.onpause = null;
		}
	}

	componentDidUpdate(prevProps)
	{
		if (prevProps !== this.props)
		{
			const { videoTrack } = this.props;

			this._setTracks(videoTrack);
		}
	}

	_setTracks(videoTrack)
	{
		if (this._videoTrack === videoTrack)
			return;

		this._videoTrack = videoTrack;

		clearInterval(this._videoResolutionTimer);
		this._hideVideoResolution();

		const { videoElement, audioElement } = this.refs;

		if (videoTrack)
		{
			const stream = new MediaStream();

			stream.addTrack(videoTrack);

			videoElement.srcObject = stream;

			videoElement.oncanplay = () => this.setState({ videoCanPlay: true });

			videoElement.onplay = () =>
			{
				audioElement.play()
					.catch((error) => logger.warn('audioElement.play() [error:"%o]', error));
			};

			videoElement.play()
				.catch((error) => logger.warn('videoElement.play() [error:"%o]', error));

			this._showVideoResolution();
		}
		else
		{
			videoElement.srcObject = null;
		}
	}

	_showVideoResolution()
	{
		this._videoResolutionTimer = setInterval(() =>
		{
			const { videoWidth, videoHeight } = this.state;
			const { videoElement } = this.refs;

			// Don't re-render if nothing changed.
			if (
				videoElement.videoWidth === videoWidth &&
				videoElement.videoHeight === videoHeight
			)
				return;

			this.setState(
				{
					videoWidth  : videoElement.videoWidth,
					videoHeight : videoElement.videoHeight
				});
		}, 1000);
	}

	_hideVideoResolution()
	{
		this.setState({ videoWidth: null, videoHeight: null });
	}
}

SmallVideoView.propTypes =
{
	isMe         : PropTypes.bool,
	isScreen     : PropTypes.bool,
	videoTrack   : PropTypes.object.isRequired,
	videoContain : PropTypes.bool,
	advancedMode : PropTypes.bool,
	videoVisible : PropTypes.bool.isRequired,
	children     : PropTypes.object,
	classes      : PropTypes.object.isRequired,
	mirrorVideo 	: PropTypes.bool
};

export default withStyles(styles)(SmallVideoView);
