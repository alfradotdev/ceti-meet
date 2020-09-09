import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import VolumeInAvatar from '../Containers/VolumeInAvatar';
import Volume from '../Containers/Volume';

const styles = () =>
	({
		volumeStyle	: window.avatar.volumeStyle,
		avatarStyle : window.avatar.avatarStyle
	});

class Avatar extends React.Component
{
	render()
	{
		const {
			display,
			classes,
			style,
			peerData,
			micState
		} = this.props;

		const boxHeight = style.height;
		const avatarHeight = boxHeight * 0.25;

		const avatarStyle = {
			avatar : {
				fontSize : `${avatarHeight}px`,
				height   : `${avatarHeight * 2}px`,
				width    : `${avatarHeight * 2}px`,
				zIndex  	: 6
			}
		};

		return (
			<React.Fragment>
				{(!display && micState === 'on') && <Volume id={peerData.id}/>}

				{display &&
					<React.Fragment>
						{micState === 'on' &&
							<VolumeInAvatar
								id={peerData.id}
								style={style}
								avatarHeight={avatarHeight * 2}
								classes={classes}
							/>
						}

						<span
							style={avatarStyle.avatar}
							className={
								classnames(
									classes.avatarStyle,
									peerData.isMe ? 'isMe': 'isPeer'
								)
							}
						>
							{peerData.isMe ? peerData.name : window.avatar.initials(peerData.name)}
						</span>
					</React.Fragment>
				}
			</React.Fragment>
		);
	}
}

Avatar.propTypes =
	{
		display  : PropTypes.object.isRequired,
		hover   	: PropTypes.bool.isRequired,
		classes  : PropTypes.object.isRequired,
		style    : PropTypes.object.isRequired,
		peerData	: PropTypes.object.isRequired,
		micState	: PropTypes.string.isRequired
	};

export default withStyles(styles, { withTheme: true })(Avatar);
