import React from 'react';
import { connect } from 'react-redux';
import {
	makePermissionSelector
} from '../../Selectors';
import { permissions } from '../../../permissions';
import classnames from 'classnames';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../../RoomContext';
import PropTypes from 'prop-types';
import { Flipper, Flipped } from 'react-flip-toolkit';
import { FormattedMessage } from 'react-intl';
import ListPeer from './ListPeer';
import ListMe from './ListMe';
import ListModerator from './ListModerator';
import Volume from '../../Containers/Volume';
import * as appPropTypes from '../../appPropTypes';
import Pagination from '../../Controls/Pagination';

const styles = (theme) =>
	({
		root :
		{
			width     : '100%',
			overflowY : 'auto',
			padding   : theme.spacing(1)
		},
		list :
		{
			listStyleType   : 'none',
			padding         : theme.spacing(1),
			backgroundColor : 'rgb(255,255,255)',
			border         	: '1.5px solid rgba(0, 0, 0, 0.1)'
		},
		listheader :
		{
			fontWeight : 'bolder'
		},
		listItem :
		{
			width        : '100%',
			overflow     : 'hidden',
			cursor       : 'pointer',
			'&.selected' :
			{
				backgroundColor : 'rgba(55, 126, 255, 1)'
			},
			'&:not(:last-child)' :
			{
				borderBottom : '1px solid #CBCBCB'
			}
		}
	});

class ParticipantList extends React.PureComponent
{
	componentDidMount()
	{
		this.node.scrollTop = this.node.scrollHeight;
	}

	getSnapshotBeforeUpdate()
	{
		return this.node.scrollTop
			+ this.node.offsetHeight === this.node.scrollHeight;
	}

	componentDidUpdate(prevProps, prevState, shouldScroll)
	{
		if (shouldScroll)
		{
			this.node.scrollTop = this.node.scrollHeight;
		}
	}

	render()
	{
		const {
			roomClient,
			advancedMode,
			isModerator,
			selectedPeerId,
			classes,
			room,
			peers
		} = this.props;

		const peersPaged = window.meetingsManage.paginate(Object.keys(peers), window.pageSize);

		let pItems = [];

		window['peerPaginated'] = peersPaged ? peersPaged.length : 0;

		if (typeof peersPaged != 'undefined')
		{
			if (typeof peersPaged[room.currentPage] != 'undefined')
			{
				pItems = peersPaged[room.currentPage];
			}
		}

		return (
			<div className={classes.root} ref={(node) => { this.node = node; }}>
				{ isModerator &&
					<ul className={classes.list}>
						<li className={classes.listheader}>
							<FormattedMessage
								id='room.moderatoractions'
								defaultMessage='Moderator actions'
							/>
						</li>
						<ListModerator />
					</ul>
				}
				<ul className={classes.list}>
					<li className={classes.listheader}>
						<FormattedMessage
							id='room.me'
							defaultMessage='Me'
						/>
					</li>
					<ListMe />
				</ul>
				<ul className={classes.list}>
					<li className={classes.listheader}>
						<FormattedMessage
							id='label.participants'
							defaultMessage='Participants'
						/>
					</li>
					<Flipper
						flipKey={pItems}
					>
						{ pItems.map((peerId) => (
							<Flipped key={peerId} flipId={peerId}>
								<li
									key={peerId}
									className={classnames(classes.listItem, {
										selected : peerId === selectedPeerId
									})}
									onClick={() => roomClient.setSelectedPeer(peerId)}
								>
									<ListPeer
										id={peerId}
										advancedMode={advancedMode}
										isModerator={isModerator}
										spotlight
									>
										<Volume small id={peerId} />
									</ListPeer>
								</li>
							</Flipped>
						))}
					</Flipper>
				</ul>
				<Pagination custom/>
			</div>
		);
	}
}

ParticipantList.propTypes =
{
	room           : appPropTypes.Room.isRequired,
	roomClient     : PropTypes.any.isRequired,
	advancedMode   : PropTypes.bool,
	isModerator    : PropTypes.bool,
	selectedPeerId : PropTypes.string,
	classes        : PropTypes.object.isRequired,
	peers          : PropTypes.object.isRequired
};

const makeMapStateToProps = () =>
{
	const hasPermission = makePermissionSelector(permissions.MODERATE_ROOM);

	const mapStateToProps = (state) =>
	{
		return {
			room           : state.room,
			isModerator    : hasPermission(state),
			selectedPeerId : state.room.selectedPeerId,
			peers          : state.peers
		};
	};

	return mapStateToProps;
};

const ParticipantListContainer = withRoomContext(connect(
	makeMapStateToProps,
	null,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.me.roles === next.me.roles &&
				prev.peers === next.peers
			);
		}
	}
)(withStyles(styles)(ParticipantList)));

export default ParticipantListContainer;
