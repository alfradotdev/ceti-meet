import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { FormattedMessage } from 'react-intl';

const styles = () =>
	({
		participantContainer : window.style.participantNameContainerStyle(),
		participantName      : window.style.participantNameStyle()
	});

const DisplayName = (props) =>
{
	const {
		smallContainer,
		hover,
		classes,
		peerData
	} = props;

	return (
		<React.Fragment>
			<div
				className={
					classnames(
						classes.participantContainer,
						hover ? 'hover' : null,
						smallContainer ? 'smallContainer' : null
					)
				}
			>
				<p className={
					classnames(
						classes.participantName,
						hover ? 'hover' : null,
						peerData.isMe ? 'isMe' : 'isPeer',
						(peerData.isMe && smallContainer) ? 'isMeSmallContainer' : null,
						(!peerData.isMe && smallContainer) ? 'isPeerSmallContainer' : null
					)}
				>
					<FormattedMessage
						id={`room.${peerData.isMe ? 'me' : 'peer'}`}
						defaultMessage={`${peerData.isMe ? 'ME' : peerData.name}`}
					/>
				</p>
			</div>
		</React.Fragment>
	);
};

DisplayName.propTypes =
	{
		identifier     : PropTypes.string.isRequired,
		cam            : PropTypes.object.isRequired,
		smallContainer : PropTypes.bool.isRequired,
		hover          : PropTypes.bool.isRequired,
		classes        : PropTypes.object.isRequired,
		peerData       : PropTypes.object.isRequired
	};

export default withStyles(styles, { withTheme: true })(DisplayName);